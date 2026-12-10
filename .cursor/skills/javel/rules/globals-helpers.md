# Global helpers

Javel registers **global functions** at boot. Do not import them in normal application code.

Manual: `documentation/Digging Deeper/Helpers.md`. Types: `Core/global.d.ts` in the framework repo; consumers rely on Javel's ambient globals in the app.

## Lifecycle

`request()`, `response()`, and `session()` exist for the **current HTTP request** after the kernel runs. Use them inside controller actions and middleware **after** `StartSession` on the web stack — not at module top level.

## Do not add dotenv

Bun loads `.env` when the app runs. Javel exposes **`env()`** and **`config()`**.

Incorrect:

```typescript
import dotenv from "dotenv";
dotenv.config();
const key = process.env.APP_KEY;
```

Correct:

```typescript
const key = env("APP_KEY");
const name = config("app.name");
```

## Do not import the current request

Incorrect:

```typescript
import { request } from "javel-jcc";
const email = request().input("email");
```

Correct:

```typescript
const email = await request().input("email");
```

Same for **`auth()`**, **`config()`**, **`logger()`**, **`cache()`** — use the global, not a facade import, unless you intentionally need the static facade API in a context without globals (rare in app code).

## Cheat sheet

| Global | Purpose |
| --- | --- |
| `app()` / `app(Class)` | Application / container |
| `request()` / `response()` | Current HTTP pair |
| `session()` / `session(key, default?)` | Session (web stack) |
| `auth()` | Authentication |
| `config()` / `env()` | Config and `.env` |
| `logger()` / `cache()` | Log and cache |
| `bcrypt` / `checkHash` | Password hashing |
| `dispatch()` | Queue jobs |
| `event()` | Events |
| `str()` | String helper |
| `now()` | Carbon instance — see [`dates-carbon.md`](dates-carbon.md) |
| `fake()` | Faker |
| `redirect()` / `back()` | Redirects |
| `inertia()` / `inertia_location()` | Inertia shortcuts |
| `view()` / `validate()` | Views / ad-hoc validation |
| `policy(Model)` | Policy instance |
| `storage_path()` / `public_path()` | Absolute paths |
| `tap()` / `defer()` | Utilities |

## Importable helpers (not globals)

For CLI, libraries, or code outside the HTTP stack:

```typescript
import { dataGet, dataSet, env } from "javel-jcc/helpers";
```

Inside a normal web action, prefer globals **`config()`** / **`env()`**.