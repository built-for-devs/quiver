# Method detail

## Status definitions

| Status | Definition | Evidence required |
|---|---|---|
| Current | Static, run and sync checks pass at the target version | The command run and the output seen |
| Stale | Runs, but uses a deprecated symbol, a removed option that still warns, or a pattern the docs no longer recommend | The warning text or the changelog entry |
| Broken | Fails to run, or calls a symbol the source does not have | The error text or the source file and line |
| Unverified | A check could not run | The reason and what would unlock it |

## Side-effect rules

| Example does | Run it? |
|---|---|
| Reads data from a sandbox project | yes |
| Writes to a sandbox project and cleans up | yes |
| Sends an email, SMS or webhook to a real address | no, `not run: sends a message` |
| Charges or refunds money | no, unless the product has a test mode and the key is a test key |
| Deletes a resource it did not create | no, `not run: deletes data` |
| Needs a production key | no, ever |

## New-example shape

1. One concept in the file name (`batch_upsert.py`).
2. Complete: imports, setup, the call, the visible result. At most 40 lines.
3. Credentials from an environment variable, named in the file.
4. Cleans up what it creates.
5. Prints a result, and the expected output is recorded beside the run command.
6. Idiomatic for the language: context managers in Python, `async` and `await` in TypeScript, `defer` in Go.
7. Pins the product version in the manifest, not in the example file.

## Choosing new examples

Rank features added since the last verified version by: journey stage served (Onboarding Setup and First Value first), the weight of the changelog entry (Breaking, Added, then Changed), and whether the feature has any example in another language. Take the top five.

## Symbol diff

Compare the exports of the pinned version and the target version: for a TypeScript package, the declared exports in the `types` entry; for Python, the names in `__init__.py` and the signatures of public functions; for a CLI, the flags in the parser. A name present in the pinned version and absent in the target is a removal; a changed signature is a rename or a change.

## Worked check

Example: `examples/python/quickstart.py`, pinned `ostrander==2.0.3`, calls `index.search(query="red running shoes", top_k=3)`. Static: the target version's `Index.search` has no `top_k` parameter (`ostrander/index.py:112`); `limit` was added. Run, with the sandbox key in `OSTRANDER_API_KEY` after `pip install ostrander==2.1.0`: `TypeError: search() got an unexpected keyword argument 'top_k'`. Status: broken. Fix: one line.
