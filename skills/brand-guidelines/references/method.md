# Method detail

Framework detail `brand-guidelines` loads when a step needs it.

## Build versus sync

| Situation | Mode | Result |
|---|---|---|
| No guidelines artifact | build | New artifact, changelog first row |
| Artifact exists, a watched field changed | sync | `update_artifact`; edit only affected sections; changelog row |
| Artifact exists, no watched field changed, no new visual input | sync | `brand-guidelines: nothing new (threshold 1 changed field).` and nothing else |
| More than one artifact exists | ask | Ask which is current; propose archiving the rest |

## Change detection

Call `get_context_history`. Compare each watched field against the context version recorded in the saved document's title block.

| Field changed | Sections to update |
|---|---|
| `brandVoice` | 2 Voice, 7 Using it by channel |
| `wordsToUse`, `wordsToAvoid` | 3 Vocabulary, 5 Examples (re-check each example against the new lists), 8 gaps |
| `customerLanguage` | 3 Vocabulary (their words) |
| `positioningStatement`, `productCategory`, `coreProblem` | 1 Who we are |
| `messagingPillars` | 7 Using it by channel (notes only) |
| Audience entries | 1 Who we are |

Sections not named are not touched. After an update, re-run the check that no avoided word appears in prose.

## Voice attributes

Format for each attribute:

| Part | Rule |
|---|---|
| Name | One or two words, plain |
| What it means | One sentence, a behavior, not a feeling |
| Do | One concrete action a writer can take |
| Don't | The failure the attribute prevents, with a real or labelled example |
| Example | A sentence from published content, linked |

Test each attribute: could a writer break it? "Friendly" cannot be broken; "uses the reader's own term for the thing" can.

Deriving from content when `brandVoice` is thin:

1. Take at least ten published items across channels.
2. Note patterns that appear in most: sentence length, person, how limits are stated, use of numbers, humor.
3. Write an attribute for a pattern only when it appears in at least half the items.
4. Mark each "derived from content, confirm" and list it in section 8 as a proposal for `brandVoice`.

## Examples rules

1. The "This" sentence is copied exactly from a published item, with its link.
2. The "Not that" sentence is the same content rewritten to break one rule, and the table says so.
3. Do not take examples from competitors.
4. Prefer examples from different channels.
5. If a published item breaks the guidelines, it is not an example; it is a finding for section 8.

## Visual rules

Quiver context holds no visual fields. Sources, in order:

1. Values the person gives in the session.
2. Existing brand artifacts (`list_artifacts` for logo, color or design-system artifacts).
3. Links to assets the person names (a design file, a stylesheet).

Rules:

- No value without a source. An unknown value stays `not provided` with an owner.
- A value read from an asset is `from asset` and names the asset.
- Conflicts between sources are shown side by side and raised as an open decision.

## Avoid list reasons

Every avoided word has a reason: no checkable content, the audience reads it negatively (quote link), a competitor owns it, or it breaks the voice. A word with no reason is a taste, and tastes go to the owner as an open decision before they are written as rules.

## Self-check before saving

1. Search the prose for every word in `wordsToAvoid`; matches may remain only in the Avoid table.
2. Every example has a link.
3. Every visual row has a source and a status.
4. Every rule has a source.
5. The title block names the context version read.
