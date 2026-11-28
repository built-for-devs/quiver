# Contributing to Quiver

## Local Dev Setup

Use a recent Node.js LTS release and a dedicated, non-production Supabase project with no existing Auth users. The [environment variable reference](README.md#environment-variables) explains the required database, Supabase, and Anthropic credentials.

```bash
git clone https://github.com/built-for-devs/quiver.git
cd quiver
npm ci
cp .env.example .env
```

Fill in the root `.env` with your development credentials. Keep `NEXT_PUBLIC_APP_URL=http://localhost:3000` and use the same URL as the **Site URL** in Supabase Auth. Prisma does not load `.env.local` automatically; use `.env` for values that both the app and migrations need.

```bash
npx prisma migrate deploy
npx prisma generate
```

`migrate deploy` applies the existing migrations without creating a new one or requiring a shadow database. Check the [Supabase Data API grants](README.md#supabase-data-api-grants), then run `npm run dev`. Open `http://localhost:3000/login`, click **Create account**, and complete onboarding.

---

## Branch Naming

- `feature/short-description` — new functionality
- `fix/short-description` — bug fixes
- `docs/short-description` — documentation changes

Branch from `main`. Keep branches short-lived.

---

## Adding a New Marketing Skill

Skills live in the `/skills` directory and come from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills). To add a new skill to Quiver:

1. Add the skill directory to `/skills/[skill-name]/SKILL.md`
2. Register it in `lib/ai/skills.ts`:
   - Add it to the `MODE_SKILLS` map (for a session mode), or
   - Add it to the `ARTIFACT_TYPE_SKILLS` map (for a specific artifact type in create mode)
3. Add a test case in `__tests__/skills.test.ts` to verify the skill loads correctly
4. Update `PINNED_VERSION` if you pulled from the upstream repo

---

## Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode during development
npm run test:watch
```

Tests use Vitest. Test files live in `__tests__/`.

---

## PR Checklist

Before opening a pull request, verify:

- [ ] `npx tsc --noEmit` passes with no errors
- [ ] `npm run build` completes successfully
- [ ] `npm test` passes
- [ ] No `any` types introduced
- [ ] No `// @ts-ignore` or `// @ts-expect-error` added
- [ ] All API routes have explicit error handling (no bare 500s)
- [ ] New UI components use shadcn/ui primitives
- [ ] Client components have `'use client'` at the top with a comment explaining why

---

## Code Style

- **TypeScript strict mode** throughout. The `tsconfig.json` enforces `strict: true`, `noUnusedLocals`, and `noUnusedParameters`.
- **No `any` types.** Use `unknown` and narrow with type guards.
- **No `@ts-ignore`.** Fix the type issue instead.
- **Every API route** must return structured error responses. Never let a route return a 500 with no body.
- **Every `lib/ai/` file** opens with a comment block explaining: what it does, what it reads from, what it produces, and edge cases.
- **Server components by default.** Only add `'use client'` when interactivity requires it.
- **Prisma for all database access.** No raw SQL except in documented edge cases.
- **Dates** displayed with `Intl.DateTimeFormat`. No raw `Date.toString()`.
- **Numbers** (monetary values, percentages) formatted with `toFixed()` or `Intl.NumberFormat`. No raw float display.
