/**
 * Deliverable shape (lib/skills/shape.ts)
 *
 * What it does: The shape check `save_artifact` runs for an output type that
 *   has a template in the vendored catalog: every `## ` section of the
 *   template (except the title block) must appear as a heading in the
 *   artifact. Pure: the template text comes from the catalog.
 *
 *   A section matches a heading of any level when the two are equal once
 *   numbering ("3.", "3)"), case, punctuation and spacing are ignored, or
 *   when the heading starts with the section name ("Findings by engine"
 *   for "Findings").
 *
 * What it produces: `requiredSections(template)`, `missingSections(template,
 *   content)`, `templateForOutputType(catalog, outputType)`.
 *
 * Edge cases:
 *   - "Title block" is the document's own title line, not a section heading.
 *   - A mode pair, "A (investor mode) or B (partner mode)", is required:
 *     one of A or B must be present.
 *   - A section whose heading says "(optional)" or names a condition the
 *     save cannot evaluate ("(deep only)", "(partner mode)", "(if
 *     applicable)") is not required; a descriptive parenthetical
 *     ("(internal)") is. Nor is a section without a **Purpose** line (notes
 *     to the writer, not a section of the deliverable).
 *   - A section whose **Purpose** or **Voice notes** say it may be left out
 *     is not required either: a clause that starts "leave the section out",
 *     "leave out when/until …", "leave out the section", "omit (the
 *     section)", "omitted when …", "the section can be omitted", or a
 *     Purpose that starts "only when / only if". Clauses about ITEMS are
 *     not ("leave out any item …", "leave out nothing", "leave the table
 *     out", "'steady' themes are omitted").
 *   - A **Structure** line that names the heading to write (`` `## X` ``)
 *     adds X as an accepted heading for that section.
 *   - When two skills declare the same output type, the template of the
 *     skill that produced the artifact wins (`preferredSkill`).
 *   - Headings inside fenced code blocks do not count, in the template or
 *     the artifact.
 */

import { readCatalogFile, type Catalog } from '@/lib/skills/catalog';

const NOT_REQUIRED = new Set(['titleblock']);

function withoutFences(markdown: string): string {
  return markdown.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, '');
}

export function normalizeHeading(text: string): string {
  return text
    .replace(/^\s*section\s+\d+\s*[—–:-]\s*/i, '')
    .replace(/^\s*(\d+[a-z]?|[a-z])[.)]\s+/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

/**
 * The template's `## ` section titles that a deliverable must carry, in
 * order: sections specified with a **Purpose** line (the catalog's
 * four-part section spec), without a condition in parentheses
 * ("(optional)", "(deep only)", "(investor mode)"), except the title block.
 */
export function requiredSections(template: string): string[] {
  return requiredSectionSpecs(template).map((s) => s.title);
}

interface SectionSpec {
  title: string;
  /** Headings that also satisfy the section: the title's "A or B" parts and any heading its Structure line names. */
  accepted: string[];
}

/** A clause that lets the whole section be left out (see the header). */
const OPTIONAL_CLAUSE =
  /^(?:leave (?:the section |this section |it )?out\b(?! (?:any|nothing|the table))|leave out the section\b|omit(?:ted)?\b(?! any)|(?:the |this )?section (?:is optional|(?:can|may) be (?:left out|omitted|skipped)))/;
const CONDITIONAL_PURPOSE = /^only (?:when|if)\b/;

// Voice-notes clauses such as "leave the section out in define mode" or
// "for web-only products" stay optional on purpose: the run's mode is not
// known when the deliverable is saved, so the check cannot tell whether the
// condition held.
function fieldText(body: string[], field: 'Purpose' | 'Voice notes' | 'Structure'): string[] {
  const label = new RegExp(`^\\s*[-*]?\\s*\\*\\*${field}:?\\*\\*:?\\s*(.*)$`, 'i');
  return body.map((l) => l.match(label)?.[1]).filter((t): t is string => t !== undefined);
}

function clauses(text: string): string[] {
  return text
    .split(/[.;]\s+|[.;]$/)
    .map((c) => c.trim().toLowerCase().replace(/^["'`]+/, ''))
    .filter(Boolean);
}

/**
 * A heading parenthetical that makes the section optional: "(optional)", or
 * a condition the save cannot evaluate: "(deep only)", "(partner mode)",
 * "(only when more than one page is requested)", "(if applicable)",
 * "(UPDATE only)", "(omit on …)". The mode or condition of a run is not
 * known at save time, so such a section may be absent. A descriptive
 * parenthetical is optional only when it names a part the template defines
 * (`modeWords`): strategy's preamble defines "the playbook (sections P1 and
 * P2)", so "(Playbook)" marks that part; roadmap-comms' "Sections 3 and 4
 * are internal" makes "(internal)" one; watch-video's "(multimodal only)"
 * makes "multimodal" a mode, so "(visual and multimodal)" is one too. A
 * parenthetical the template defines nowhere ("(internal)" alone, or
 * "(Summary)" when the preamble merely uses the word) does not make a
 * section optional.
 *
 * A mode pair, "A (investor mode) or B (partner mode)", is not optional:
 * every run is in one of the two modes, so one of A or B must be present.
 */
const OPTIONAL_HEADING = /\((?:[^)]*\b(?:optional|only|mode|if|when|unless|omit|applicable)\b[^)]*)\)/i;
const STOP_WORDS = new Set(['and', 'the', 'for', 'with', 'from', 'this', 'that', 'into', 'each', 'section', 'sections']);

function parentheticalWords(title: string): string[] {
  const inner = title.match(/\(([^)]*)\)/)?.[1] ?? '';
  return (inner.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter((w) => !STOP_WORDS.has(w));
}

// How a preamble names a separate part: "the playbook (sections P1 and P2)",
// or "Sections 3 and 4 are internal". Any other preamble word is prose.
const SECTION_REFS = String.raw`sections?\s+[a-z]?\d+(?:\s*(?:,|and|to|-|–)\s*[a-z]?\d+)*`;
const PART_BEFORE_SECTIONS = new RegExp(String.raw`\b([a-z]{4,})\s*\(${SECTION_REFS}\s*\)`, 'g');
const SECTIONS_ARE_PART = new RegExp(String.raw`\b${SECTION_REFS}\s+(?:are|is)\s+(?:the\s+)?([a-z]{4,})\b`, 'g');

function preamblePartWords(preamble: string): string[] {
  const text = preamble.toLowerCase();
  return [PART_BEFORE_SECTIONS, SECTIONS_ARE_PART]
    .flatMap((re) => Array.from(text.matchAll(re), (m) => m[1]))
    .filter((w) => !STOP_WORDS.has(w));
}

/**
 * Words that name a part or mode of the template: the parts its preamble
 * names explicitly (`preamblePartWords`) and the words of its conditional
 * parentheticals.
 */
export function templateModeWords(preamble: string, titles: string[]): Set<string> {
  const words = new Set(preamblePartWords(preamble));
  for (const title of titles) if (OPTIONAL_HEADING.test(title)) parentheticalWords(title).forEach((w) => words.add(w));
  return words;
}

/** The title's "A or B" alternatives; an "or" inside parentheses does not split. */
function alternatives(title: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < title.length; i++) {
    if (title[i] === '(') depth++;
    else if (title[i] === ')') depth = Math.max(0, depth - 1);
    else if (depth === 0 && /^\s+or\s+/i.test(title.slice(i))) {
      parts.push(title.slice(start, i));
      const sep = title.slice(i).match(/^\s+or\s+/i)![0];
      i += sep.length - 1;
      start = i + 1;
    }
  }
  parts.push(title.slice(start));
  return parts.map((p) => p.trim()).filter(Boolean);
}

/** "A (investor mode) or B (partner mode)": every alternative carries its own condition, so one of them always applies. */
function isModePair(title: string): boolean {
  const alts = alternatives(title);
  return alts.length > 1 && alts.every((a) => OPTIONAL_HEADING.test(a));
}

function withoutParentheticals(text: string): string {
  return text.replace(/\([^)]*\)/g, ' ').trim();
}

export function sectionIsOptional(title: string, body: string[], modeWords: ReadonlySet<string> = new Set()): boolean {
  if (isModePair(title)) return false;
  if (OPTIONAL_HEADING.test(title)) return true;
  if (parentheticalWords(title).some((w) => modeWords.has(w))) return true;
  const purpose = fieldText(body, 'Purpose').flatMap(clauses);
  if (purpose.some((c) => CONDITIONAL_PURPOSE.test(c) || OPTIONAL_CLAUSE.test(c))) return true;
  return fieldText(body, 'Voice notes').flatMap(clauses).some((c) => OPTIONAL_CLAUSE.test(c));
}

function structureHeadings(body: string[]): string[] {
  return fieldText(body, 'Structure').flatMap((t) =>
    Array.from(t.matchAll(/`#{1,6}\s+([^`]+?)\s*`/g)).map((m) => m[1])
  );
}

function requiredSectionSpecs(template: string): SectionSpec[] {
  const sections: { title: string; body: string[] }[] = [];
  const preamble: string[] = [];
  for (const line of withoutFences(template).split('\n')) {
    const match = line.match(/^##\s+(.+?)\s*#*\s*$/);
    if (match) sections.push({ title: match[1].trim(), body: [] });
    else if (sections.length > 0 && !/^#\s/.test(line)) sections[sections.length - 1].body.push(line);
    else if (sections.length === 0 && !/^#\s/.test(line)) preamble.push(line);
  }
  const modeWords = templateModeWords(preamble.join('\n'), sections.map((s) => s.title));
  return sections
    .filter((s) => !NOT_REQUIRED.has(normalizeHeading(s.title)))
    .filter((s) => s.body.some((l) => /\*\*Purpose:?\*\*/i.test(l)))
    .filter((s) => !sectionIsOptional(s.title, s.body, modeWords))
    .map((s) => ({
      title: s.title,
      accepted: alternatives(s.title)
        .flatMap((a) => (isModePair(s.title) ? [a, withoutParentheticals(a)] : [a]))
        .concat(structureHeadings(s.body))
        .map(normalizeHeading)
        .filter(Boolean),
    }));
}

function headings(content: string): string[] {
  const out: string[] = [];
  for (const line of withoutFences(content).split('\n')) {
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (match) out.push(normalizeHeading(match[1]));
  }
  return out;
}

/** The required sections the content has no heading for. "A or B" in a title accepts either. */
export function missingSections(template: string, content: string): string[] {
  const present = headings(content);
  return requiredSectionSpecs(template)
    .filter(({ accepted }) => !accepted.some((wanted) => present.some((h) => h === wanted || h.startsWith(wanted))))
    .map((s) => s.title);
}

/**
 * The template for an output type: the `<output_type>-template.md` of the
 * skill that declares it, else the template paired with the rubric whose
 * frontmatter names the output type, else that skill's chosen template when
 * the output type is its primary one. Null when no skill declares it or it has none.
 */
export function templateForOutputType(
  catalog: Catalog,
  outputType: string,
  preferredSkill?: string | null
): { skill: string; template: string } | null {
  const all = Array.from(catalog.skills.values());
  const preferred = all.filter((e) => e.name === preferredSkill);
  for (const entry of preferred.concat(all.filter((e) => e.name !== preferredSkill))) {
    if (!entry.outputTypes.includes(outputType)) continue;
    const named = `references/${outputType}-template.md`;
    // A rubric declares its output type in frontmatter; its template is the
    // file of the same stem (competitors: asset-audit-rubric.md declares
    // competitive-asset-audit, so asset-audit-template.md is its template).
    const paired = entry.rubrics
      .filter((r) => r.outputType === outputType)
      .map((r) => r.path.replace(/-rubric\.md$/, '-template.md'))
      .find((p) => entry.references.includes(p));
    const path = entry.references.includes(named)
      ? named
      : paired ?? (entry.outputTypes[0] === outputType ? entry.templatePath : null);
    const template = path ? readCatalogFile(entry, path) : null;
    if (template) return { skill: entry.name, template };
  }
  return null;
}
