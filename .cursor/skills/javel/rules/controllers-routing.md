# Controllers and routing

Manual: `documentation/The Basics/Controllers.md`, `documentation/Architecture Concept/Dependency-Injection.md`.

## `@Inject` and `@Action` are optional

Use them only for **constructor** or **method** dependency injection — not on every controller.

Incorrect (decorators by default with no injection):

```typescript
@Inject()
export class PostController extends Controller {
  @Action()
  async index() {
    return Post.query().get();
  }
}
```

Correct (simple controller):

```typescript
import { Controller } from "javel-jcc/Routing/Controller";

export class PostController extends Controller {
  constructor() {
    super();
  }

  async index() {
    return { posts: await Post.query().get() };
  }
}
```

With DI: `@Inject()` on the class; `@Action()` on methods that receive injected parameters.

## Route files

- **`routes/web.ts`** — already in the `web` middleware group.
- **`routes/api.ts`** — already prefixed with `/api` and the `api` group.

Do not add those prefixes twice.

## Route model binding

Parameter name matches the route key — framework calls `User.find` (or custom `Route.model` / `Route.bind`).

```typescript
@Action()
show(user: User) {
  return user;
}
```

String params need `@Action({ params: ["id"] })` in order.

## Form requests

Type the action argument as your `FormRequest` subclass; validation runs before the method:

```typescript
async store(storePostRequest: StorePostRequest) {
  const data = request().validated();
}
```

## Middleware order (web)

Cookies → session → CSRF → Inertia → route/controller middleware → action.

**`session()`** and **`auth()`** are valid inside the action; they are not valid before `StartSession`.

## Scaffold new classes

```bash
bun jcc make:controller PostController
bun jcc make:model Post -mcr
bun jcc make:request StorePostRequest
```

One class per file. See `AGENTS.md` for generator flags.