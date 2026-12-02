# Method detail

## Claim classes

| Class | Test | Severity |
|---|---|---|
| Sourced | Matches a `proofPoints` entry, a research entry, a quote id or a public URL the piece or the author supplies | none |
| Weaker source | The source supports a smaller claim than the sentence makes | medium: rewrite to the source |
| Unsourced | No source found in context or research | high: cut, or list the source needed |
| Contradicted | Context, a research entry or a competitor record says otherwise | high: replace with the sourced version |
| Product behaviour | Describes what the product does | high unless the documentation or a proof point says it |

A claim made by a customer in a quote is sourced to the quote, and the piece must keep the quote's meaning.

## Finding format

| # | Location | Dimension | Severity | Problem | Replacement |
|---|---|---|---|---|---|

Location is the heading and the first four words of the sentence. Severity is `high`, `medium` or `low`. Replacement is the new sentence, or `cut`, or `source needed: <what>`.

Number the findings in reading order. A finding that spans several places lists them in the Location cell separated by semicolons.

## Comparing voice

Take two or three published pieces for the same audience: `list_content(status: "published")`, then `get_content` for their tags. Compare, in this order: sentence length (count words in the first ten sentences), person (we, you, they), use of questions, use of lists, how the piece opens and ends. Report a mismatch only when it is consistent across the piece, and name the published piece compared.

## Verdict mapping

| Score out of 10 | Verdict |
|---|---|
| at or above `high` | Ship |
| between `low` and `high` | Revise and rereview |
| below `low` | Return to content-draft |

A sure-no hit sets the verdict to Return to content-draft even when the total is high.
