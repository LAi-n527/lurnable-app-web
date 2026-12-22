// Copied from lurnable-2027 packages/core/src/titles.ts so both sites title things the same way. Change it there first.
/**
 * Platform rule: career, job and role titles are ALWAYS shown in Title Case,
 * wherever they appear ("Robotics and Automation Engineer", "A day as a
 * Biomedical Engineer"). Store titles through `formatCareerTitle` and never
 * lower-case them in UI copy. See AGENTS.md, "Content rules".
 */

/** Short joining words stay lower case unless they start or end the title. */
const MINOR_WORDS = new Set([
  "a", "an", "and", "as", "at", "but", "by", "for", "in", "nor", "of", "on", "or", "the", "to", "via", "with",
]);

/** Abbreviations that keep their own casing. Add to this list rather than special-casing in UI code. */
const FIXED_WORDS = new Map(
  [
    "AI", "AR", "VR", "XR", "UX", "UI", "IT", "HR", "PR", "QA", "R&D", "CEO", "CFO", "CTO", "COO", "NHS", "NGO",
    "ESG", "SEO", "PLC", "ROS", "CAD", "CNC", "IoT", "iOS", "DevOps", "MLOps", "3D", "2D", "B2B", "B2C", "BIM",
    "GIS", "ICT", "STEM", "SEN", "SENCO", "PE", "RE", "TV", "IAS", "IPS", "IFS", "CA", "MBBS", "DJ", "VFX", "RF", "ML", "NLP", "SRE", "RSE", "PWP", "DPO", "BSL", "NPD", "EV", "IES", "SMP", "CCUS", "S&C",
  ].map((w) => [w.toLowerCase(), w]),
);

function capitalise(raw: string): string {
  // Keep surrounding punctuation, e.g. "(r&d)" → "(R&D)".
  const match = /^([^A-Za-z0-9&]*)(.*?)([^A-Za-z0-9&]*)$/.exec(raw);
  const [, before = "", part = raw, after = ""] = match ?? [];
  return before + capitaliseCore(part) + after;
}

function capitaliseCore(part: string): string {
  if (!part) return part;
  const fixed = FIXED_WORDS.get(part.toLowerCase());
  if (fixed) return fixed;
  // Words with deliberate inner capitals (McKinsey, YouTube) are left alone.
  if (/[a-z][A-Z]/.test(part)) return part;
  return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
}

/** Capitalise each piece of a hyphenated or slashed word: "full-stack" → "Full-Stack". */
function formatWord(word: string, isEdge: boolean): string {
  if (!isEdge && MINOR_WORDS.has(word.toLowerCase())) return word.toLowerCase();
  return word
    .split(/([-/])/)
    .map((piece) => (piece === "-" || piece === "/" || piece === "" ? piece : capitalise(piece)))
    .join("");
}

export function formatCareerTitle(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean);
  return words.map((w, i) => formatWord(w, i === 0 || i === words.length - 1)).join(" ");
}

/** Words that start with a vowel letter but a consonant sound ("a University Lecturer"). */
const CONSONANT_SOUND = /^(uni|use|usu|uti|ure|uro|eu|ewe|one\b|once|ubiq|uber|ukrain)/i;
/** Words that start with a silent h ("an Hour", "an Honest Broker"). */
const SILENT_H = /^(hour|honest|honou?r|heir)/i;
/** Letters whose spoken name starts with a vowel sound, for abbreviations read letter by letter. */
const VOWEL_SOUND_LETTERS = new Set(["a", "e", "f", "h", "i", "l", "m", "n", "o", "r", "s", "x"]);
/** Abbreviations said as words, not letter by letter. */
const SAID_AS_WORDS = new Set(["UNESCO", "UNICEF", "NASA", "NATO", "OPEC", "FIFA", "ISRO", "IKEA"]);

/**
 * "a" or "an" before a word, by sound rather than spelling: "an Advocate", "a University
 * Lecturer", "an Hour", "an MBA Graduate", "a UX Designer". Use it wherever a career title
 * follows the article, so copy never reads "a Advocate".
 */
export function aOrAn(next: string): "a" | "an" {
  const word = next.trim().split(/\s+/)[0] ?? "";
  const letters = word.replace(/^[^A-Za-z0-9]+/, "");
  if (!letters) return "a";
  if (/^[0-9]/.test(letters)) return /^(8|11|18)/.test(letters) ? "an" : "a";
  // Abbreviations (two or more capitals, e.g. MBA, SEO, UX, NHS) are read letter by letter.
  const abbr = /^[A-Z]{2,}(?![a-z])/.exec(letters);
  if (abbr && !SAID_AS_WORDS.has(abbr[0])) return VOWEL_SOUND_LETTERS.has(abbr[0][0]!.toLowerCase()) ? "an" : "a";
  if (SILENT_H.test(letters)) return "an";
  if (CONSONANT_SOUND.test(letters)) return "a";
  return /^[aeiou]/i.test(letters) ? "an" : "a";
}

/** The article and the title together: withArticle("Advocate") → "an Advocate". */
export function withArticle(title: string): string {
  return `${aOrAn(title)} ${title}`;
}

/** Joining words that stay lower case inside a platform title (not at its start or end, or after a colon). */
const TITLE_MINOR = new Set([...MINOR_WORDS, "vs", "vs.", "per"]);

/**
 * Platform rule (founder, December 2026): every name and title on the platform (page titles,
 * headings, subheadings, menus, tabs, card names, buttons) is in Title Case with "&" instead of
 * "and": "My Decisions", "Your Next Step", "Careers & Jobs". Sentences stay in sentence case.
 *
 * Unlike `formatCareerTitle`, words that already carry capitals (GCSE, PRISM, McKinsey, iOS) or
 * digits (Y13, 3D) are kept as written, and nothing is lower-cased except the joining words.
 */
export function formatTitle(text: string): string {
  const withAmp = text.replace(/(\S)\s+and\s+(?=\S)/g, "$1 & ");
  const parts = withAmp.split(/(\s+)/);
  const words = parts.filter((p) => p.trim());
  let index = 0;
  let afterBreak = true;
  return parts
    .map((part) => {
      if (!part.trim()) return part;
      const i = index++;
      const isEdge = i === 0 || i === words.length - 1 || afterBreak;
      afterBreak = /[:·—–|?!]$/.test(part) || part === "-";
      return titleWord(part, isEdge);
    })
    .join("");
}

function titleWord(word: string, isEdge: boolean): string {
  if (/[@]|https?:|\.\w+\//.test(word)) return word;
  const match = /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u.exec(word);
  const [, before = "", core = word, after = ""] = match ?? [];
  if (!core) return word;
  const lower = core.toLowerCase();
  if (!isEdge && TITLE_MINOR.has(lower)) {
    return core === lower || core === lower.charAt(0).toUpperCase() + lower.slice(1) ? before + lower + after : word;
  }
  // Abbreviations are written in capitals by their authors; a lower-case "it" or "pe" is a word.
  const pieces = core.split(/([-/])/).map((piece) => {
    if (!piece || piece === "-" || piece === "/") return piece;
    if (/\p{Lu}/u.test(piece.slice(1)) || /\d/.test(piece)) return piece;
    return piece.charAt(0).toUpperCase() + piece.slice(1);
  });
  return before + pieces.join("") + after;
}

/** True when a short label is already in platform Title Case. */
export function isTitleCase(text: string): boolean {
  return formatTitle(text) === text;
}

/**
 * For shared heading components that receive a title from many places (Fold, Section, WsHead):
 * Title Case, unless the heading is written as a sentence (ends with "." or "!"), which keeps its
 * own wording.
 */
export function asTitle<T>(text: T): T {
  if (typeof text !== "string") return text;
  return (/[.!]$/.test(text.trim()) ? text : formatTitle(text)) as T;
}
