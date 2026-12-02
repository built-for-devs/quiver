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

## Skills

The `/skills` directory is the [Artemis catalog](https://github.com/built-for-devs/artemis), vendored at one commit recorded in `skills/PINNED_VERSION`. Never edit a file under `/skills` by hand. A new skill, or a change to one, is a pull request to the artemis repository, followed by a new pin here:

```bash
node scripts/vendor-artemis.mjs <sha>
npx vitest run __tests__/skills.test.ts __tests__/skills-sources.test.ts
```

The script refuses a commit that has no approved release record in the artemis repository. The script prints which skill names left and arrived. If a name that `lib/ai/skills.ts` maps has left, the tests fail; update the map in the same pull request and say so in its description. Changing the map is an approval gate.

A team can also install its own skill from a public GitHub repository in Settings, Skills.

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
