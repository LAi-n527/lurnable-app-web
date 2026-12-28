// Fails when the public feeds and the pages disagree: `npm run check:feeds`.
import { readFileSync } from "node:fs";
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const cat = read("src/lib/catalogue.ts");
const problems = [];

const onPage = [...read("src/views/ToolsLogic.tsx").matchAll(/\[(['"])(.+?)\1, '([^']+)', '(\/[^']+)'\]/g)].map((m) => ({ q: m[2], name: m[3], path: m[4] }));
const inFeed = [...cat.matchAll(/^ {4}\["([^"]+)", "([^"]+)", "(\/[^"]+)"/gm)].map((m) => ({ name: m[1], q: m[2], path: m[3] }));
const key = (t) => `${t.path} | ${t.name} | ${t.q}`;
for (const t of onPage) if (!inFeed.some((x) => key(x) === key(t))) problems.push(`On /games but not in the feed: ${key(t)}`);
for (const t of inFeed) if (!onPage.some((x) => key(x) === key(t))) problems.push(`In the feed but not on /games: ${key(t)}`);
if (!onPage.length) problems.push("Could not read the tools on /games");

// Page prices, as the page logic writes them.
const nums = (f, re) => { const m = read(f).match(re); if (!m) problems.push(`No price found in ${f}`); return m ? m.slice(1).map(Number) : []; };
const price = (id) => [...(cat.match(new RegExp(`^ {2}${id}: \\[([\\s\\S]*?)\\],$`, "m"))?.[1] ?? "").matchAll(/amount_minor: (\d+)/g)].map((m) => Number(m[1]) / 100);
const same = (what, a, b) => { if (a.join() !== b.join()) problems.push(`${what}: page ${a} · feed ${b}`); };
same("UCP", nums("src/views/UCPLogic.tsx", /price: fmt\((\d+),cur\)/), price("ucp"));
same("Polymaths", nums("src/views/PolymathsLogic.tsx", /price: fmt\((\d+),cur\)/), price("polymaths"));
same("UEP", nums("src/views/UEPLogic.tsx", /uep1: fmt\((\d+),cur\), uep2: fmt\((\d+),cur\)/), price("uep"));
for (const [i, id] of ["atlas", "full"].entries()) {
  const feedP = Object.fromEntries([...cat.match(new RegExp(`^ {2}${id}: \\{ (GBP.*?) \\}`, "m"))[1].matchAll(/([A-Z]{3}): (\d+)/g)].map((m) => [m[1], m[2] / 100]));
  for (const m of read("src/views/AtlasLogic.tsx").match(/const FIXED = \{(.*?)\};/)[1].matchAll(/([A-Z]{3}):\[(\d+),(\d+)\]/g)) same(`${id} ${m[1]}`, [Number(m[2 + i])], [feedP[m[1]]]);
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`Feeds match the pages: ${inFeed.length} tools, 5 products.`);
