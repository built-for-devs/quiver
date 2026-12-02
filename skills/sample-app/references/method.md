# Method detail

## Scope rules

| Rule | Limit |
|---|---|
| Product capabilities used | the core loop from `coreProblem`, nothing else |
| Production concerns | exactly one of: authentication, error handling, configuration, tests |
| Files | 15 at most |
| Commands from clone to running | 3 at most: install, copy env file, start |
| Languages | 1 |
| Services beyond the product | 0, unless the core loop needs one |
| Lines per source file | 100 at most |

## First-project selection

| Candidate | Job | Stack | Shows of the product | Verdict |
|---|---|---|---|---|
| Small HTTP API with login | Protect one route | Node and Express | Sessions, verification | Chosen: exercises the core loop in four calls |
| Full-stack notes app | Login and a database | Next.js and Postgres | Sessions, UI components | Skipped: needs a database and a UI the sample would have to maintain |
| CLI that signs in a user | Device login | Node | Device flow | Skipped: the audience research names web backends |

## Verification run

1. Create a scratch directory outside the repo and copy the sample into it.
2. Copy `.env.example` to `.env`. Set the one credential from the person's shell variable, never from chat.
3. Install with the stack's default command.
4. Run the tests.
5. Start the app in the background.
6. Make one request or action that exercises the core loop, and one that proves the production concern (for authentication, a request without a session).
7. Stop the app and delete the scratch directory.
8. Record each command, the output and the exit code.

A check that cannot run is `not run` with the reason. The decision's recommendation is no when install, test or start was not run.

## Secrets rule

`.env.example` holds names and obvious placeholders (`THORNLEY_SECRET_KEY=replace-with-your-secret-key`). A value in the format of a real key, even an expired one, is a Sure no.

## Maintenance map shape

| Product surface | Used in | Check by |
|---|---|---|
| `Thornley.sessions.verify` | src/auth.js | `code-examples` on each release, and the sample's own test |
