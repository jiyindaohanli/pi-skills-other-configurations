# Development plan depth

Grilling a program does not stop at "what it does". Each branch ends in an artifact concrete enough that a developer who never spoke to you can build it without asking a question, and a tester can write the test from the plan alone.

## Depth ladder

Descend every branch through all six rungs. A branch is settled only when its bottom rung is named.

1. **Outcome** — who is hurt today, what changes after ship, how you would notice.
2. **Scenario** — numbered actor steps, success path and failure path, one scenario per real situation.
3. **Rule** — the decision each scenario forces, phrased as a testable statement.
4. **Data** — entity → field → type, nullability, constraint, example.
5. **Interface** — call → input, output, errors, limits.
6. **Build** — the file, migration, job, or flag that carries it.

Depth is part of the **frontier**: a round asks about field types, error codes and concurrency, not only about features. Rungs 4–6 that you leave unnamed are the assumptions the user never got to correct.

## What each branch must produce

**Requirements** — ID (`R1`, `R2`), one sentence each, an acceptance check, and whether it is in or out of scope.

**Domain model** — entities, relationships with cardinality, and the lifecycle: which states exist, what moves between them, what is terminal.

**Fields** — one row per field: name, type, nullable, default, unit or format, constraint or full enum, source (user input, computed, external), one example value. No field without a type and an example; no enum without all its values; every timestamp names its timezone; every amount names currency and precision; every ID names how it is generated.

**Schema** — one line per table: name, primary key, unique keys, each index with the query it serves, and whether referential rules live in the database or in code. For a change, list the columns added, altered and dropped, where existing rows get their value, whether the currently deployed code still runs against the new shape (a rolling deploy keeps both live), the migration script's path and order, whether it is safe to re-run, its expected duration and lock risk, and which changes cannot be undone — for each irreversible one, what is kept until the new shape proves out.

**Interfaces** — one block per call: method and path (or function signature), auth, request fields by reference to the field table, response shape, error codes with the condition that fires each, pagination and page size limits, idempotency key, and what breaks compatibility.

**Edges** — empty, one, many, duplicate submit, concurrent edit, permission denied, upstream timeout, partial failure, retry after success. Each gets the intended behaviour, never the word "handle".

**Non-functional** — expected volume, latency target with a percentile, retention, who may see what, audit trail, rollout order and feature flag.

**Docs** — the files to write, one line of purpose each, and which existing doc this one replaces or extends.

**Tests** — one check per requirement, plus the failure case that has to go red before the fix.

**Scope guard** — every field, table, endpoint and document traces to a requirement that reads, writes, breaks or costs something. Anything else ships cost with no reader: cut it, and cut the question that would have produced it.

## Plain language

Write for the person who builds it, and assume they are smart but new to this domain.

- **One name per concept.** Keep a short table of `concept | the one name | what it is, in 10 words | names we do not use`. Everyday words win over invented ones.
- **Define on first use**, in about ten words, then use the term freely.
- **Follow every abstract rule with a concrete instance** carrying realistic values: not "the amount is validated" but "`amount` is 1–999999 cents, `1999` means ¥19.99, and `2000.5` is rejected".
- **Numbers, not adjectives.** "p95 under 200 ms, 50 req/s" beats "fast"; "3 concurrent editors" beats "several".
- **Localize the plan** — write the prose in the language the user thinks in (中文 for this user), and keep identifiers, paths, field names and API routes in their code form; a Chinese sentence quoting `order_id` is one term, not two.

## The plan file

Write the plan to one file, default `docs/plan/<topic>.md` (confirm the path in a round; the repo may already have a home for it).

Order sections as decisions settle, so the file is readable mid-session:

```
Scope · Assumptions · Decision log · Requirements · Domain model ·
Fields · Interfaces · Edges · Non-functional · Migration · Docs · Tests · Open questions
```

- **Decision log** — one line per settled decision: what was decided, why, and what would change it. Append as rounds close, so a lost session costs nothing. A reopened decision is struck through with its successor and the trigger that reopened it, never deleted — the reversal is the most informative line in the log.
- **ADR** — when the repo has a decision-record folder (`docs/adr`, `docs/rfc`, or its own convention), every decision that constrains future work graduates to one numbered record named for the decision; the log keeps the index.
- **Assumptions** — every guess you made on the user's behalf, each phrased so they can strike it. An assumption written down is a question; an assumption left out is a bug.
- **Open questions** — the frontier, at any moment; empty at the end, or every entry explicitly deferred with a name.
- When a later round overturns an earlier section, rewrite that section the same round. A plan that contradicts itself is worse than no plan.

## Done criterion

The session is done when every rung is filled: each requirement has an acceptance check, each field a type and an example, each interface its errors, each edge a stated behaviour, each assumption listed rather than implied, and the open-questions list empty or deferred by name. The test: a developer who never spoke to you builds it, and a reviewer can find the four places you are most likely wrong without asking you which they are.
