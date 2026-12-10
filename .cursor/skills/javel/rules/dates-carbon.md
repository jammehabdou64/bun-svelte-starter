# Dates and Carbon

Manual: `documentation/Digging Deeper/Carbon.md`.

## Prefer `now()` and `Carbon` over raw `Date`

Incorrect (manual date math when Carbon fits):

```typescript
const expires = new Date();
expires.setDate(expires.getDate() + 7);
```

Correct:

```typescript
const expires = now().addDays(7);
```

## `now()` is global

```typescript
now();
now("2024-01-01");
now().addDays(3).toISOString();
```

Returns a **`Carbon`** instance (date-fns-backed, Laravel-like API).

## Import `Carbon` when you need the class

Use when typing, parsing, or calling static helpers:

```typescript
import { Carbon } from "javel-jcc/Date";

const parsed = Carbon.parse("2026-09-26");
const stamp = Carbon.now();
```

Use **`now()`** in controllers, jobs, and middleware during a request. Import **`Carbon`** when the type or static API is required.

## Database timestamps

The database still stores strings or native columns. Format or cast at the model boundary if application code should work with **`Carbon`**.