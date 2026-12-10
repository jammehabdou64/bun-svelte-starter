---
name: javel
description: >-
  Apply when writing, reviewing, or scaffolding Javel applications (javel-jcc,
  bun jcc, app/, routes/, Inertia, Eloquent-style models). Triggers: controllers,
  middleware, migrations, form requests, jobs, facades vs globals, request(),
  session(), auth(), config(), env(), now() / Carbon, queues, validation,
  routing, or "Laravel on Bun". Always read the mapped rule files under rules/
  before editing — especially globals-helpers and dates-carbon. Do not add dotenv,
  Express, or Core/ imports in application code.
metadata:
  author: javel-jcc
---

# Javel application development (javel-jcc)

Best practices for **application** code on **`javel-jcc`**, organized as an index of rule files. For full APIs, read **`node_modules/javel-jcc/documentation/`** or **`AGENTS.md`** at the app root — do not invent methods.

## Consistency first

Before applying a rule, check what the app already does. Follow sibling controllers, routes, and models. Javel allows multiple valid patterns (e.g. with or without `@Inject`); match the codebase unless you are fixing a clear bug.

## How to apply

1. Read **`AGENTS.md`** (app root or `node_modules/javel-jcc/AGENTS.md`) for layout and generators.
2. Map the task to the **rule index** below. Read every mapped **`rules/*.md`** file before editing.
3. Use **Bun** and **`bun jcc`** — see [`rules/runtime-bun.md`](rules/runtime-bun.md).
4. Make the smallest change. One class per file; use **`bun jcc make:*`** for new classes.
5. Verify with **`bun test`** and, for HTTP/UI, **`bun jcc serve`**.

## Rule index

Cross-cutting tasks often need more than one rule file.

| Concern | Read |
| --- | --- |
| **`request()`, `env()`, `auth()`, session, no dotenv** | [`rules/globals-helpers.md`](rules/globals-helpers.md) |
| **`now()`, Carbon, dates** | [`rules/dates-carbon.md`](rules/dates-carbon.md) |
| **Route, DB, Inertia, import paths** | [`rules/facades-imports.md`](rules/facades-imports.md) |
| Controllers, routes, DI, form requests | [`rules/controllers-routing.md`](rules/controllers-routing.md) |
| Bun, CLI, folders, verification | [`rules/runtime-bun.md`](rules/runtime-bun.md) |

## Source of truth (package docs)

| Need | File under `javel-jcc/documentation/` |
| --- | --- |
| Imports | `Getting-Started/Imports.md` |
| Helpers (globals) | `Digging Deeper/Helpers.md` |
| Carbon | `Digging Deeper/Carbon.md` |
| Directory layout | `Getting-Started/Directory-structure.md` |
| Inertia / Vite | `Getting-Started/Frontend.md` |
| Cursor setup | `Getting-Started/Agent-Skills.md` |

## Quick pointer (`globals.md`)

[`globals.md`](globals.md) is a short entry point that links to the same **`rules/`** files — use when you only need globals, dates, or facades.