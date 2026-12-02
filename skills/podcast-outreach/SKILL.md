---
name: podcast-outreach
description: "When the person wants to find podcasts where their audience listens and get pitches drafted for a guest from the team. Also use when they say 'podcast outreach', 'get us on podcasts', 'pitch podcasts', 'podcast guest pitch', 'shows our developers listen to', or casually 'any podcasts we should be on'. For talks and workshops, see talk-and-workshop. For press, see public-relations."
metadata:
  artemis-inputs: "audience, guest (a named team member), topic or angle (optional), shows to consider (optional)"
  artemis-reads: "positioning, audience, messaging, voice, proof, competitors"
  artemis-pulls: "research, quotes, competitors, content"
  artemis-writes: "artifact, task, decision"
  artemis-adapters: "none"
  artemis-output-type: "podcast-outreach-plan"
  artemis-public: "true"
  artemis-decision: "per-item yes_no"
---

# Podcast outreach

Load `artemis:conventions` first. It wins on tools, Quiver reads and writes, scoring, decisions and memory.

## Intake

1. **Context.** `get_context`, then read only: `positioningStatement`, `messagingPillars`, `keyDifferentiators`, the audience entry (`audiences.<slug>`, else `icpDefinition`), `competitiveLandscape`, `brandVoice`, `wordsToUse`, `wordsToAvoid`, `customerLanguage`, `proofPoints`.
2. **Lists.** `list_research_entries` filtered to the audience (shows and creators they name), `list_quotes` (a quote that names a show is evidence), `get_competitive_intel` and `list_competitors` (shows where competitors appeared, as recorded), `list_content` (talks, posts and past podcast appearances by the guest, which the pitch can cite), `list_artifacts` for earlier `podcast-outreach-plan` artifacts so the same show isn't pitched twice.
3. **Memory.** `recall(query: "podcast pitches", scope: "me")` and `recall(query: "podcast pitches", scope: "workspace")` when the memory tools exist.
4. **Rubric.** `get_rubric(output_type: "podcast-outreach-plan", audience: <slug>)`. When the workspace has none, offer the shipped one in `references/podcast-outreach-plan-rubric.md`.
5. **Questions.** Ask only what Quiver didn't answer: who the guest is and what the guest has publicly said or built, the show pages or episode lists when the person has them, and the guest's own email or inbox the pitch will be sent from. Confirm context where it speaks: "Context says the audience is Rails team leads. Still right?"

## Method

Load `references/method.md` for the show score, the pitch rules and the follow-up rule.

1. **Collect candidate shows from evidence only.** Sources: shows the audience names in research entries or quotes, shows where a competitor appeared (competitor intel), shows the person names. A show named by none of these is not added. Check `list_artifacts` and skip any show pitched in an earlier plan unless the person says to re-pitch.
2. **Get each show's facts from its own pages.** Host names, format (interview, panel, solo), episode length, cadence, the last five guest names and episode titles, how guests are booked (form, email, agent only, invite only), topics covered, reach only where the show publishes it. The person pastes the pages or gives the URLs. A fact not provided is "not stated".
3. **Score each show** on five criteria, 0 to 5: audience match, guest fit, format fit, booking path, published reach (method.md). Choose shows at or above 3.5, at most six. A show with no booking path cannot score above 2.5 on that criterion and is listed with its reason.
4. **Define the guest and the angles.** One guest named by the person. Credentials come only from `proofPoints` or text the person supplies about the guest. An angle is a problem the show's listeners have, told through something the guest did, backed by a proof point: "What we changed after a retry storm took down a customer's database." Two or three angles per guest; assign each show the angle that matches its recent episodes. The product is named once, as context for the story, not as the topic.
5. **Write each pitch** under 150 words:
   - a subject line naming the angle, not the guest or the product;
   - the first line names one recent episode from the show's list and says specifically what in it connects to the angle;
   - the angle in two sentences;
   - one proof sentence;
   - one prior talk or post by the guest from `list_content` or supplied by the person, linked;
   - one ask: a conversation of the show's usual length;
   - no attachments, no flattery without a named episode, no media kit.
   Voice follows `brandVoice`; the guest's first-person voice is used where the guest sends it.
6. **Draft one follow-up per show.** It adds one new fact or one new angle and stays under 60 words. It is sent no earlier than 7 days after the pitch and only when the person says to send it.
7. **Skipped shows.** Each skipped show lists the criterion that failed and the evidence.
8. **Raise one decision per chosen show.** Each carries the pitch, the score and the evidence. Competitor appearances on a show are flagged in the decision summary.

## Output

- **Deliverable.** Follows `references/podcast-outreach-plan-template.md`, every section in order and within its word range. Match the specificity of `references/example-kelpwire.md`, not its shows, lengths or numbers.
- **Becomes.** One artifact: `save_artifact(type: "other", title: "Podcast outreach plan: <audience name> <YYYY-MM-DD>", skill_used: "artemis:podcast-outreach", tags: ["artemis", "podcast-outreach", "<audience slug>"])`. A same-day rerun for the same audience uses `update_artifact`.
- **Score.** Against the rubric, routed by conventions section 6. Contact is always a decision, whatever the score.
- **Ends with.** One `yes_no` decision per chosen show: "Send the pitch to the host of Rails Unplugged as drafted?"

```json
{
  "type": "yes_no",
  "question": "Send the pitch to the host of Rails Unplugged as drafted?",
  "summary": "Show score 4.0. Guest Bianca Moreau, angle: retry storms and customer databases. Booking path: the show's guest form. A competitor appeared on episode 212.",
  "artifact_id": "a_4d09ae",
  "evidence_url": "https://app.quiver.example/research/re_8",
  "recommend": "yes",
  "reason": "Two research entries name the show and its last five guests are founders or CTOs of infrastructure products.",
  "score": 8,
  "action": { "skill": "podcast-outreach", "params": { "step": "mark-sent", "show": "Rails Unplugged", "guest": "Bianca Moreau" } }
}
```

A yes approves the pitch. Bianca Moreau sends it herself, from her own inbox or the show's guest form. The carry-out step records the send as a task, asks for the sent thread link or form confirmation, and completes the decision with it. The skill never sends the pitch.

When `create_decision` does not exist, end the artifact with the Decisions block from conventions section 9.

End the run with the artifact link, a coverage line (show pages supplied, episode lists read, shows skipped for no evidence), the score and the decisions.

## Pitfalls

- Pitching a show because it ranks well somewhere. The audience and the guest list decide.
- A pitch that is about the product. The listeners want the story and the lesson.
- Naming no episode. A pitch without a specific recent episode reads as bulk mail.
- Credentials the guest can't back up. Use proof points or what the person supplies.
- Ignoring the booking path. A show that books through a form gets the form, not a cold email to the host.
- Reach claims from memory. Use what the show publishes, or "not stated".
- Re-pitching a show that passed. Check earlier plans first.

## Related

- `artemis:talk-and-workshop`: when the guest's story should be a talk.
- `artemis:public-relations`: press angles and outlets, which this skill leaves out.
- `artemis:cold-email`: the sequence craft behind the follow-up.
- `artemis:content-draft`: a post version of the guest's story, to link in the pitch.
