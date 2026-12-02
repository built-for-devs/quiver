---
name: rfp-answers
description: "When the person has an RFP, RFI, vendor questionnaire or security questionnaire to answer and wants answers drafted from the maintained answer bank, with gaps flagged. Also use when they say 'security questionnaire from a customer', 'fill in this vendor assessment', 'RFP due Friday', 'do we have an answer for SOC 2 questions', 'update the answer bank', or, casually, 'got a 200 question spreadsheet from legal'. For the public security page, see trust-page. For a scoped offer, see proposal."
metadata:
  artemis-inputs: "questionnaire (file or pasted text), buyer name, due date (optional), answer-bank owner (optional)"
  artemis-reads: "positioning, voice, proof"
  artemis-pulls: "artifacts, research"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "rfp-answers"
  artemis-public: "true"
  artemis-decision: "yes_no"
---

# RFP answers

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only the fields in `artemis-reads`: `positioningStatement`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `proofPoints`. Product and company facts that answer a question come from the answer bank and context, never from memory.
2. **The answer bank.** `list_artifacts` for the artifact tagged `rfp-answer-bank`, then `get_artifact`. It is a markdown table of answers, each with an id, the question as buyers phrase it, the answer, a category, the owner who confirmed it, the date confirmed, a review-by date, and the evidence document if any. When no bank exists, say so and create one from this run: every answer is `draft` and becomes usable only when its owner confirms it.
3. **Related artifacts.** The trust page (`list_artifacts` for the artifact tagged `trust-page`) and any earlier `rfp-answers` artifact for the same buyer, read with `get_artifact`.
4. **The questionnaire.** Read the file or pasted text. Keep the buyer's numbering and section names. If the file cannot be read, say which part failed and ask for the text.
5. **Memory.** `recall(query: "rfp answers", scope: "me")` and `recall(query: "rfp answers", scope: "workspace")` when the memory tools exist.
6. **Rubric.** Look up the workspace rubric for `rfp-answers` (conventions, section 5). When there is none, offer the shipped one in `references/rfp-answers-rubric.md`.
7. **Questions.** Ask only what neither the bank nor context answers: the due date, who submits, and whether the buyer has an NDA in place. Confirm the rest: "The bank has 84 confirmed answers, 11 past their review date. Is the bank owner still Ines Duarte?"

## Method

Load `references/method.md` for the match rules, the status definitions and the answer forms.

1. **Split the questionnaire into questions.** One row per question: the buyer's id, section, the text, and the type (closed yes/no, free text, evidence request, attachment request, pricing). Count them. Do not merge or skip questions; if a question is out of scope, it stays in the table with the status `not applicable` and the reason.
2. **Match each question to the bank.** Match on meaning, not wording. Three outcomes: `match` (same facts), `partial` (the bank covers part), `none`. A bank answer past its review-by date matches as `stale`.
3. **Draft from bank wording.** Adapt the framing to the question's form. Never change a fact: a number, a certification, a date, a scope. Closed questions open with Yes, No, Partial or Not applicable, followed by one sentence of scope. Free-text answers use the brand voice and are as long as the buyer's field allows.
4. **Never answer a control question from inference.** A question about a control (encryption, access review, incident response, data residency, subprocessors, certifications) is answered only from a confirmed bank answer or the trust page. Otherwise the status is `gap`.
5. **Handle gaps as work.** Each `gap` and `stale` row gets an owner by category (security, legal, engineering, finance, product), a task with the due date, and the answer cell reads `[owner to supply]`. Create one `create_task` per owner with the questions grouped, not one per question.
6. **Handle evidence requests.** SOC 2 report, penetration-test summary, policies, insurance certificates: list each as an attachment the person provides, name the bank entry that says it exists and its date, and note whether the buyer requires an NDA first. If no bank entry says the document exists, it is a gap.
7. **Check consistency.** Compare the answers against each other and against the trust page. A contradiction (two retention periods, two subprocessor counts) is flagged and not resolved by the skill.
8. **Prepare the bank updates.** New or changed answers go in a table of proposed bank entries. An entry enters the bank only after its owner confirms it; the artifact lists the owner to ask. After the person confirms, `update_artifact` on the bank adds the entries with owner, date and review-by.
9. **Set the verdict.** Count by status. The recommendation on the decision is `no` while any control question is `gap` or `stale`; otherwise `yes`.

## Output

- **Deliverable.** Follows `references/rfp-answers-template.md`, every section in order and within its word range. Match the specificity of `references/example-cairnwell.md`, not its lengths, channels or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "RFP answers: <buyer> <YYYY-MM-DD>", skill_used: "artemis:rfp-answers", tags: ["artemis", "rfp-answers", "<buyer slug>"])`. A rerun for the same buyer the same day uses `update_artifact`. The answer bank is a separate artifact tagged `rfp-answer-bank`, changed only with owner confirmation.
- **Score.** Against the rubric, routed by conventions section 6.
- **Ends with.** One `yes_no` decision: "Send the <buyer> answers with <n> open gaps as drafted?", with the score, the biggest reason, and the evidence link (the questionnaire or the bank entry behind the weakest answer). Nothing is submitted by this skill.

## Pitfalls

- Answering a control question because it sounds like something the product probably does.
- Rewording a bank answer so a number or scope shifts.
- Treating "partial" as "yes". Say what is covered and what is not.
- Resolving a contradiction by picking one answer. The owner decides.
- Adding unconfirmed answers to the bank, which then feed the next questionnaire.
- Attaching a document the bank does not say exists.

## Related

- `artemis:trust-page`: the public security, privacy and compliance page the answers must agree with.
- `artemis:proposal`: the commercial offer that travels with an RFP response.
- `artemis:sales-kit`: objection answers on security, for calls.
- `artemis:deal-deck`: a deck for the same buyer.
