---
title: "Rate Limits Are a Design Input, Not an Error to Retry"
excerpt: "When you integrate with SaaS APIs that enforce quotas, budget calls per workflow, pace requests on your side, honor Retry-After, and alert on quota burn instead of on individual 429s."
date: "2026-12-12"
tags: ["APIs", "Reliability", "Integrations", "Automation"]
coverImage: "/images/blog/rate-limits-are-a-design-input.jpg"
---

A rate limit is not an error condition. It is a budget, the same way memory or a latency target is a budget, and it belongs in the design before the first request goes out. Most integration code treats it the other way around: call the API as fast as possible, and when a `429` comes back, retry in a loop until it works. That approach holds up at low volume and falls apart exactly when the business needs it most, during a backfill, a busy week, or a second workflow sharing the same credentials. Part of my recent work for a Las Vegas real-estate company was adding rate-limit management, error handling and validation to API data flows between WordPress, Gravity Forms and Podio. The lesson I took from it is simple: design for the quota, and the retries become rare and boring.

## A quota is a shared budget

Start by counting. For each workflow, write down how many API calls one run makes. A lead intake that searches for an existing contact, creates an item, updates a field and adds a comment is four calls, not one. Multiply by how often it runs on a normal day and on a busy day.

Then add up every workflow that uses the same credentials or the same app registration, because that is usually the unit the vendor counts against. Some APIs, Podio among them, count calls over an hourly window rather than per second. That means:

- A one-off backfill script can starve the live intake workflow.
- A new workflow quietly reduces the headroom of every existing one.
- A loop with a bug can burn the whole window in minutes.

Once you see the quota as shared, a few decisions follow. Reserve headroom for the flows that matter most. Run backfills with their own pacing, outside busy hours, and with separate credentials if the vendor allows it. Treat every new workflow as a request for budget, not just a new feature.

## Read what the API tells you

Most APIs tell you a lot about their limits if you look at the responses:

- **The status code.** `429 Too Many Requests` is the standard, but not every API uses it. Some older APIs return a different code or a `403` with a message. Check the docs and test it on purpose rather than assuming.
- **`Retry-After`.** When present, this is the server telling you exactly how long to wait. It can be a number of seconds or an HTTP date, so handle both.
- **Quota headers.** Many APIs return remaining calls and a reset time on every response, even successful ones. Header names vary by vendor. Log them; they are the input for pacing and for alerting.

Ignoring these and using a fixed sleep is guessing when the answer is in the response.

## Backoff with jitter, honoring Retry-After

When a call does get limited, the retry policy has three jobs: respect the server's hint, spread retries out so many workers do not wake up at the same moment, and give up after a bounded effort.

```ts
const MAX_ATTEMPTS = 5;
const BASE_DELAY_MS = 500;
const MAX_INLINE_WAIT_MS = 30_000;

function retryAfterMs(header: string | null): number | null {
  if (!header) return null;
  const seconds = Number(header);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
  const date = Date.parse(header); // HTTP-date form
  return Number.isNaN(date) ? null : Math.max(0, date - Date.now());
}

async function callWithBackoff(send: () => Promise<Response>): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    const res = await send();
    const retryable = res.status === 429 || res.status >= 500;
    if (!retryable || attempt >= MAX_ATTEMPTS) return res;

    const serverWait = retryAfterMs(res.headers.get("Retry-After"));
    // Long waits belong to the queue, not to a sleeping worker.
    if (serverWait !== null && serverWait > MAX_INLINE_WAIT_MS) return res;

    const ceiling = Math.min(MAX_INLINE_WAIT_MS, BASE_DELAY_MS * 2 ** (attempt - 1));
    const jitter = Math.random() * ceiling; // full jitter
    const delay = (serverWait ?? 0) + jitter; // keep jitter even when the server sets the floor
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
}
```

The jitter matters more than it looks. Without it, every worker that was limited at the same time retries at the same time, hits the limit together again, and the cycle repeats. The early return for long waits matters too: if the server asks you to come back later, a worker sleeping for that long is wasted capacity, and a restart loses the work.

## Pace on your side with a token bucket

Backoff is how you recover from hitting the limit. A token bucket is how you avoid hitting it in the first place. The idea is small: a bucket holds a number of tokens, it refills at a steady rate, and every outbound call has to take a token first. If the bucket is empty, the call waits locally instead of going out and getting rejected.

Set the refill rate below the vendor's limit, not at it. Your clock and theirs do not agree perfectly, other clients may share the quota, and you want headroom for the urgent flows. If more than one process calls the same API, the bucket has to live somewhere they all share, such as Redis or a database row, otherwise each process paces itself correctly and together they still overshoot.

## Spend fewer calls

The cheapest call is the one you do not make:

- **Batch** where the API supports it. One bulk request instead of fifty single ones changes the budget math entirely.
- **Cache lookups.** Field definitions, option lists, user IDs and app metadata rarely change. Fetch them once with a sensible expiry instead of on every run.
- **Ask for less.** Request only the fields you need, and filter on the server rather than downloading everything and filtering locally.
- **Prefer webhooks to polling** when the source supports them. A poll that finds nothing new still costs a call.

## Queue the work instead of retrying in a loop

An in-process retry loop holds a worker, a connection and often a webhook request open while it waits. Under load, every caller is doing the same thing, and the pile of waiting work grows faster than it drains.

A queue changes the shape of the problem. Incoming events become jobs. Workers pull jobs at the pace the token bucket allows. When a call is limited with a long `Retry-After`, the job goes back on the queue with a delay instead of blocking a worker. The webhook can be acknowledged immediately, nothing is lost on a restart, and a burst of traffic becomes a longer queue instead of a wall of failures.

## Make retries safe

Every retry assumes the first attempt did not take effect, and that assumption is sometimes wrong. A request that timed out may have created the record before the connection dropped. Retry it blindly and you get two leads, two comments, two emails.

So every write that can be retried needs to be idempotent: send an idempotency key if the API supports one, or look up by a stable external ID before creating. I wrote about the mechanics in [idempotency keys](/blog/idempotency-keys-not-just-for-payments). Rate-limit handling and idempotency are two halves of the same design. You cannot retry freely without it.

## Alert on quota burn, not on failures

If you alert on every `429`, you will either drown in alerts or learn to ignore them, and both are bad. A handled `429` is the system working as designed.

The signals worth alerting on are about the budget:

- **Burn rate.** Remaining quota compared with the time left in the window. If the current pace will exhaust the quota before the reset, someone should know now, not when calls start failing.
- **Queue age.** How long the oldest job has been waiting. A growing queue means you are consuming slower than events arrive, which is a capacity problem you can act on.
- **Jobs that exhausted their retries.** These are real failures and need a person, with the business identifier attached so they can be fixed.

## The short version

- Treat the rate limit as a budget you design against, shared by every workflow on the same credentials.
- Count calls per run, multiply by volume, and reserve headroom for the flows that matter.
- Read the status code, `Retry-After` and quota headers instead of guessing.
- Back off exponentially with jitter, honor `Retry-After`, and cap both the wait and the attempts.
- Pace requests on your side with a shared token bucket set below the vendor limit.
- Batch, cache lookups, request less, and prefer webhooks to polling.
- Queue work and re-enqueue with a delay instead of retrying in a loop.
- Make every retried write idempotent.
- Alert on quota burn rate and queue age, not on individual `429`s.
