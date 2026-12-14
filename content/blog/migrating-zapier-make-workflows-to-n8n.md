---
title: "Moving Zapier and Make.com Workflows to n8n Without Breaking the Business"
excerpt: "Inventory every trigger, rebuild in n8n around sub-workflows, run old and new side by side, and only then move the triggers: a migration plan for automations the business depends on."
date: "2026-12-10"
tags: ["Automation", "n8n", "Integrations", "Migration"]
coverImage: "/images/blog/migrating-zapier-make-workflows-to-n8n.jpg"
---

Moving automations from Zapier or Make.com to n8n looks like a rebuild job, but it is really a migration of undocumented production systems. Every Zap and every scenario is a small piece of business logic that someone set up years ago, and the business usually only learns what it did on the day it stops doing it. So the order matters more than the tooling: inventory everything first, rebuild second, prove the new version behaves the same with a parallel run, and only then move the triggers. I recently did this for a real-estate company in Las Vegas (We Buy Any Vegas House), moving their workflows off Zapier and Make.com onto n8n, with WordPress and Gravity Forms on one side and Podio, including GlobiFlow automations, on the other. This is the plan I recommend.

## Why this is harder than it looks

The visual editors make each workflow look simple. Trigger, a few steps, done. The complexity hides in three places:

- **Implicit behavior.** A Zapier formatter step that trims a phone number, a Make filter that silently drops entries without an email, a delay step nobody remembers adding. These are business rules, even if nobody wrote them down as such.
- **Coupling between workflows.** One scenario creates a record, another one watches for new records and does something else. Move only the first and the second starts behaving differently.
- **Platform-owned state.** Polling triggers remember what they have already seen. Deduplication, retries and error emails are partly handled by the old platform. When you leave, you have to rebuild those guarantees yourself.

None of that shows up in a screenshot of the workflow. It shows up in the outputs.

## Start with an inventory, not the editor

Before opening n8n, I build a sheet with one row per Zap or scenario. The columns that earn their place:

- Name and platform
- Trigger type: webhook, schedule, or a polling app trigger
- Source system and destination systems
- Credentials and connections it uses
- Rough frequency and when it last ran
- **Owner**: the person who notices when it breaks
- **Outcome**: one sentence in business terms

The outcome column is the one people skip and the one that matters most. "Runs on new Gravity Forms entry" describes the mechanism. "When someone submits the form, a lead exists in Podio with the right fields and the right person is notified" describes what the business actually depends on. The outcome is what you will test against later.

The inventory also surfaces the workflows you should not migrate at all. Anything that has not run in months, has no owner, or duplicates another workflow goes into a separate list to confirm and retire.

## Rebuild around sub-workflows

Zaps and scenarios tend to grow by copying. The same "look up the contact, normalize the phone number, find or create the item" sequence appears in five places with small differences. Porting that one to one into n8n just moves the duplication.

Instead, I pull shared steps into sub-workflows: small workflows with a defined input and output, called from thin parent workflows. The parent owns the trigger and the routing. The children own one job each. A fix to phone normalization then lands everywhere at once, and each child can be tested in isolation with pinned sample data.

While rebuilding, question every workaround. A delay step might exist because an API needed time to index a new record, or because someone was guessing. Ask the owner, check the history, and either keep it with a comment or drop it on purpose.

## Run old and new side by side

This is the step that turns a risky cutover into a boring one, and it is the same idea I described in [shadow mode](/blog/shadow-mode-underrated-feature-flag). The old workflow keeps doing the real work. The new n8n workflow receives the same input and computes what it would write, but either writes nowhere or writes to a sandbox space.

Getting the same input to both sides depends on the trigger. Most form tools and CRMs let you register more than one webhook, so you can point a second one at n8n. For polling triggers, the n8n version can poll the same source on its own schedule.

Then compare. For each event, record the payload the new workflow would have sent next to what the old one actually wrote, and diff them field by field. Normalize before diffing (date formats, whitespace, phone formatting) or you will drown in differences that do not matter. The ones that remain are your bug list, and fixing them goes back to the rebuild step. When a workflow has run clean on real traffic for long enough to cover its usual cases, move its trigger, disable the old one, and keep it disabled rather than deleted for a while.

Cut over one workflow at a time, in the order of least coupled first.

## Webhooks will arrive twice

During cutover there is always a window where both sides can see the same event, and webhook providers retry when they do not get a prompt success response. Either way you get duplicates, so the new workflows need to be idempotent from day one.

The pattern is the one from [idempotency keys](/blog/idempotency-keys-not-just-for-payments): pick a stable key from the source (the form entry ID, the CRM item ID plus the event type), record it before doing the work, and skip anything you have already processed. A small table outside n8n is the simplest place to keep those keys, because it survives workflow edits and re-imports. Respond to the webhook quickly and do the slow work after, so the provider does not retry because your workflow took too long.

## When the HTTP Request node becomes spaghetti

n8n's HTTP Request node can talk to anything, which is exactly how it gets out of hand. The signs:

- The same auth headers pasted into a dozen nodes
- Pagination built from IF nodes, counters and merges
- Every API failure producing a different error shape
- Code nodes after every call to reshape the response

For the Vegas client I ended up building custom n8n nodes to bridge the gaps between their REST APIs and the enterprise platforms they used. A custom node gives you a typed credential that is stored and tested once, pagination handled inside the node, named operations instead of raw URLs, and one consistent error output: status, whether it is retryable, a readable message, and the upstream identifier.

The cost is real. You now maintain a package, you have to deploy it to your n8n instance, and you need to check it on n8n upgrades. My rule of thumb: if several workflows call the same API and the auth or pagination is not trivial, build the node. If it is one GET request in one workflow, leave it as an HTTP Request node.

## Error workflows and alerting

On the old platforms, failure emails arrived more or less by default. In n8n you have to set this up, and it is worth doing before the first cutover, not after the first silent failure.

Each workflow points to an error workflow in its settings. That error workflow starts from the Error Trigger and sends a message with the workflow name, the failed node, a link to the execution, and the business identifier (the lead or item ID), routed to the owner from the inventory. An alert that says "workflow failed" gets ignored. An alert that says which lead did not reach Podio gets fixed.

Two other things I add during the rebuild:

- **Validation at the top.** Check required fields and formats as soon as data enters the workflow, and fail with a clear message instead of three nodes deep inside a CRM call.
- **Retries only for transient failures.** Timeouts, rate limits and server errors deserve a retry with a pause. A validation error will fail the same way every time, so retrying it only adds noise.

## What to leave behind

A migration is the cheapest moment you will ever get to delete things. I leave behind:

- Workflows with no owner and no recent runs
- Logic that duplicates the destination's own automation. If Podio's GlobiFlow already sets a status, the n8n workflow should not also set it. Pick one home for each rule.
- Hard-coded IDs and copied credentials. Move them into credentials and a small config sub-workflow.
- The habit of fixing things by copying a workflow and editing the copy

Before cancelling the old subscriptions, export whatever history you might need for audits. You will not get it back later.

## The short version

- Treat the move as a migration of production logic, not a rebuild in a new editor.
- Inventory every workflow with its trigger, owner and business outcome before touching n8n.
- Rebuild around sub-workflows so shared steps live in one place.
- Run old and new in parallel, diff the outputs, and move triggers one workflow at a time.
- Make every webhook handler idempotent, because duplicates will happen during and after cutover.
- Build a custom node when several workflows fight the same API's auth, pagination and errors.
- Set up error workflows that alert a named owner with the business ID, before the first cutover.
- Use the migration to retire what nobody needs.
