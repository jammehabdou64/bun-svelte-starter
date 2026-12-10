# Facades and imports

Manual: `documentation/Getting-Started/Imports.md`.

## Facades are imported — not globals

Incorrect (treating facades as globals):

```typescript
// routes/web.ts — Route is not on globalThis
Route.get("/posts", [PostController, "index"]);
```

Correct:

```typescript
import { Route } from "javel-jcc/Support/Facades/Route";

Route.get("/posts", [PostController, "index"]);
```

## Prefer path imports

```typescript
import { Route } from "javel-jcc/Support/Facades/Route";
import { DB } from "javel-jcc/Support/Facades/DB";
import { Inertia } from "javel-jcc/Support/Facades/Inertia";
import { Controller } from "javel-jcc/Routing/Controller";
import { Action, Inject } from "javel-jcc";
```

Root barrel `import { Route, DB } from "javel-jcc"` is allowed; path imports are clearer for agents and humans.

## Common facades

| Facade | Typical use |
| --- | --- |
| `Route` | `routes/web.ts`, `routes/api.ts` |
| `DB` | Queries, `DB.transaction()` |
| `Inertia` | `Inertia.render`, shared middleware |
| `Http` | Outbound HTTP (`allowRestricted()` when needed) |
| `Gate` | Authorization |
| `URL` | `URL.route(name, params)` |
| `Hash` | Or global `bcrypt` / `checkHash` |
| `Cache` / `Storage` / `Mail` | Infra (or global `cache()` where equivalent) |
| `Log` | Or global `logger()` |

## Do not import application code from `Core/`

Incorrect:

```typescript
import { Request } from "../../../Core/Http/Request/Request";
```

Correct:

```typescript
import { FormRequest } from "javel-jcc/Http/Request/FormRequest";
```

## Globals vs facades (summary)

| Need | Use |
| --- | --- |
| Current request, session, env, config in an action | Globals — [`globals-helpers.md`](globals-helpers.md) |
| Defining routes, queries, outbound HTTP | Import facades |
| Date math in app code | `now()` / `Carbon` — [`dates-carbon.md`](dates-carbon.md) |