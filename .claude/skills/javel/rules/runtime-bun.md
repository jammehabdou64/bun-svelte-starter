# Runtime (Bun)

## Commands

| Task | Command |
| --- | --- |
| HTTP server | `bun jcc serve` |
| Tests | `bun test` or `bun test path/to/file.test.ts` |
| Migrations | `bun jcc migrate` |
| Scaffold | `bun jcc make:*` |
| Inertia / Vite dev | `bun run watch` |
| Production bundle | `bun jcc app:build` |

Use **`bun jcc`** for framework CLI — not `npm run` wrappers unless the app defines them.

## Stack constraints

- **Bun** only for install, test, and serve (`bun install`, `bun test`, `bun jcc serve`).
- **No Express** and no second HTTP server — Javel uses `Bun.serve` via `bun jcc serve`.
- **No dotenv** — Bun loads `.env`; use **`env()`** / **`config()`**.

## Where code lives

| Kind | Location |
| --- | --- |
| Controllers, middleware, models, … | `app/` |
| Routes | `routes/web.ts`, `routes/api.ts` |
| Inertia pages | `resources/js/Pages` |
| Views | `resources/views` |

Framework changes belong in the **`javel-jcc`** package (`Core/`), not in application repos.

## Verify changes

1. Run the narrowest **`bun test`** that covers the change.
2. For HTTP or UI, run **`bun jcc serve`** and confirm the real response — not only that TypeScript compiles.