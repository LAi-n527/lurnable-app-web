import { formatTitle } from "./titles";

/** formatTitle, but our own domain names stay lower case ("Visit lurnable.ai", not "Lurnable.ai"). */
export function title(text: string): string {
  return keepTogether(formatTitle(text).replace(/\b(Lurnable|Linkuble|Skilluble|Clued)\.(ai|app|com|media)\b/g, (m) => m.toLowerCase()));
}

/** A short word never ends a line: "of", "the", "&" and friends stay with the word after them. */
export function keepTogether(text: string): string {
  return text
    .replace(/(^|\s)(a|an|the|of|to|in|on|at|for|and|or|&|by|with|is|it|we|our|your)\s/gi, (_m, sp, w) => `${sp}${w}\u00a0`);
}
