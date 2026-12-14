---
title: "LLM Automation Pipelines Need the Boring Parts Most"
excerpt: "Treat the model call as an unreliable API: validate against a schema, store intermediate results, route low-confidence output to people, and test every prompt change."
date: "2026-12-11"
tags: ["AI", "Automation", "Reliability", "Architecture"]
coverImage: "/images/blog/llm-automation-pipelines-need-boring-engineering.jpg"
featured: true
---

An LLM automation pipeline is a normal distributed system with one unusually unreliable dependency in the middle, and it should be engineered that way. The prompt gets most of the attention, but whether the pipeline holds up depends on everything around the model call: schemas, validation, retries, stored intermediate results, a review queue, regression tests and logs. At White Space Solutions I build and maintain AI-based automation pipelines for client operations, and the more of these I work on, the more the important part looks like plain backend engineering. This post is the checklist I now apply to any pipeline that has a model call somewhere inside it.

## The model is an external API with a creative streak

When I integrate a third-party payment or shipping API, I assume it will time out, return errors and change behavior between versions. I wrap it, validate what comes back, and make sure a failure there does not corrupt anything downstream.

A model call deserves the same treatment, plus one extra failure mode: it can return a well-formed, confident and wrong answer. A shipping API that breaks usually breaks loudly. A model that breaks often looks fine. So the design question is not "how do I write a better prompt", it is "what does the rest of the system do when this call returns something bad".

## Ask for structure, then check it

The first rule is that free text never flows into the rest of the system. If a step needs fields, the model returns JSON, and that JSON is validated against a schema before anything else touches it. Most providers now offer some form of structured output or JSON mode, and it helps, but I still validate on my side. The schema is the contract, and I do not hand enforcement of my contract to someone else's API.

When validation fails, the most useful retry is not a blind retry. I send the original prompt again with the validation error attached, so the model knows exactly what was wrong. If the second attempt also fails, the item goes to a person, not to a default value.

```ts
import { z } from "zod";

const Invoice = z.object({
  vendorName: z.string().min(1),
  invoiceDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  total: z.number().nonnegative(),
  currency: z.string().length(3),
});
type Invoice = z.infer<typeof Invoice>;

type CallModel = (prompt: string) => Promise<string>;

async function extractInvoice(text: string, callModel: CallModel): Promise<Invoice> {
  const prompt = buildPrompt(text);
  const first = Invoice.safeParse(parseJsonOrNull(await callModel(prompt)));
  if (first.success) return first.data;

  const retryPrompt =
    `${prompt}\n\nYour previous answer failed validation:\n` +
    `${first.error.message}\nReturn only JSON that matches the schema.`;
  const second = Invoice.safeParse(parseJsonOrNull(await callModel(retryPrompt)));
  if (second.success) return second.data;

  // Goes to the review queue. Never fall back to a guessed value.
  throw new ExtractionRejected(text, second.error);
}
```

Two details matter here. The model call is injected, so the function does not care which provider or SDK sits behind it, and tests can pass a fake. And a schema only checks shape. A date that parses can still be the wrong date. Where I can, I add semantic checks on top: totals that should add up, dates that should fall in a plausible range, IDs that should exist in the database. Those checks are cheap and catch a whole class of confident mistakes.

## Keep the deterministic work out of the prompt

A common habit is to give the model the whole job: clean the input, find the right section, extract the fields, format the output, decide what to do next. Every one of those steps that can be done with ordinary code should be done with ordinary code.

Before the model call, I normalize encodings, strip boilerplate, split documents into the parts that matter, and look up any reference data the model needs instead of hoping it knows. After the call, I convert units, format dates, map free-text categories to known enums, and apply business rules. The model handles the part that genuinely needs language understanding and nothing else.

This makes the prompt shorter, which usually makes it cheaper and more consistent. It makes most of the pipeline testable with normal unit tests. And when something goes wrong, the bug is either in the input or in the one step that is allowed to be fuzzy.

## Make every step re-runnable without paying twice

Pipelines fail halfway. A later step hits a rate limit, a downstream API is down, a deploy restarts the worker. When that happens I want to re-run the pipeline and have it pick up where it stopped, not repeat every model call from the beginning.

The pattern is the same one I described in [idempotency keys are not just for payments](/blog/idempotency-keys-not-just-for-payments). Each step gets a key derived from its input and its configuration, something like a hash of the normalized input, the step name, the prompt version and the model identifier. Before calling the model, the step checks for a stored result under that key. If one exists, it uses it. If not, it calls the model, validates, and stores the result before moving on.

Stored intermediate results pay off beyond cost. I can debug a bad output by looking at exactly what each step produced, and re-run only the steps after a fix. Because the prompt version is part of the key, changing a prompt invalidates the cached results for that step without touching anything upstream.

Side effects need the same care. If the last step sends an email, creates a record in a client's system or updates a CRM, that action gets its own idempotency key so a retry does not do it twice.

## Confidence is a routing decision

Not every output should be acted on automatically. The question is how to decide which ones need a person.

I am cautious about asking the model to rate its own confidence. A self-reported score is one signal at most. Signals I compute myself are easier to reason about: did validation pass on the first attempt or only after a retry, did the semantic checks pass, did a field fall back to "unknown", does the extracted value match something I can look up. Those combine into a simple routing rule: confident items go straight through, everything else goes to a review queue.

The review queue is part of the product. It needs the original input, the model's output, the reason it was flagged, and a way to correct and approve in one place. Those corrections are also the best source of new test cases.

## A golden set is your regression suite

Someone adds an instruction to handle a new edge case, and other cases quietly get worse. Without tests, nobody notices until a client does.

So every pipeline gets a golden set: a small collection of real, anonymized examples with the expected output for each. It does not need to be large to be useful. What matters is that it covers the cases that have broken before and the cases the business cares about most. Every prompt change, model change or pre-processing change runs against it, and the result is a pass rate per field, not a vibe. I treat evals as regression tests, and a drop blocks the change the same way a failing unit test would.

For bigger changes, such as moving to a new model, I like to run the new version next to the old one on live traffic without acting on its output, then compare. That is the same idea as [shadow mode](/blog/shadow-mode-underrated-feature-flag), and it works just as well for prompts as it does for business rules.

## Version prompts like code

Prompts live in the repository, not in a dashboard or a database row someone edits by hand. Each prompt has a version, and every stored result records which prompt version and which model produced it. When an output looks wrong three weeks later, I can see exactly what generated it, reproduce it, and check whether the current version still makes the same mistake.

It also makes rollback boring: reverting a bad prompt is a normal deploy.

## Log what you will be asked about later

Every model call writes a structured log entry with the step name, prompt version, model identifier, token counts or cost, latency, attempts and the routing decision. Not the full input if it contains client data, just enough to join back to the stored result.

With that in place, questions like "why did costs go up", "which step is slow" or "did the review rate change after the last prompt update" have answers instead of guesses.

## The short version

- Treat the model call as an unreliable external API. Design for the case where it returns something well-formed and wrong.
- Require structured output and validate it against a schema on your side. On failure, retry once with the validation error, then send the item to a person.
- Add semantic checks on top of the schema; shape is not correctness.
- Do everything deterministic in code before and after the model call. Keep the model's job small.
- Key each step by input, prompt version and model, store intermediate results, and make re-runs skip paid calls that already succeeded.
- Route low-confidence outputs to a review queue using signals you compute, not only the model's own confidence.
- Keep a golden set of real examples and run it on every prompt or model change. Evals are regression tests.
- Version prompts in the repository and record the prompt version and model on every result.
- Log cost, latency, attempts and model version per call so you can answer questions about the pipeline with data.
