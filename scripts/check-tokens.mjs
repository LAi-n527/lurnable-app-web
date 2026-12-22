// Fails when the shared design tokens drift from lurnable.ai's (apps/web/src/app/globals.css in lurnable-2027).
// CI fetches that file into tmp/upstream-globals.css first; see .github/workflows/tokens.yml.
import { readFileSync } from "node:fs";

const pick = (css) => {
  const root = css.match(/:root\s*{([\s\S]*?)}/)?.[1] ?? "";
  return Object.fromEntries([...root.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
};
const ours = pick(readFileSync("src/app/tokens.css", "utf8"));
const theirs = pick(readFileSync(process.argv[2] ?? "tmp/upstream-globals.css", "utf8"));
const drift = Object.keys(ours).filter((k) => k in theirs && theirs[k] !== ours[k]);
if (drift.length) {
  console.error("Design tokens differ from lurnable.ai:\n" + drift.map((k) => `  ${k}: ours ${ours[k]}, lurnable.ai ${theirs[k]}`).join("\n"));
  process.exit(1);
}
console.log(`Tokens match lurnable.ai (${Object.keys(ours).length} checked).`);
