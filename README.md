# lurnable.app (public pages)

The new public pages of lurnable.app: families & students only. Built to the approved designs (Lurnable.app Redesign, 22 Dec 2026) and the positioning brief (`claude/lurnable-app-positioning-brief.md` in the Lurnable Alpha project).

- Next.js 16, static export (`out/`), deployed on Vercel. Same stack, tokens and title rules as `lurnable-com-web`.
- **Only listed paths come here.** Everything else stays on the current Replit app, unchanged: sign-in, Google sign-in callback, Aalam's school pages and dashboards, B2C accounts, `/api/*`, checkout. A path moves only when its new page is ready, at the **same URL** (or with a 301).
- **Tools:** each tool keeps its URL and main keyword (title & H1), serves one version as HTML (method, sources, FAQ), shows "Data Used & Last Checked" from the data registry, and is checked before it moves (`claude/lurnable-app-tools-audit-dec-2026.md`).
- Design tokens are copied from lurnable.ai (`src/app/tokens.css`). `npm run check:tokens <path to lurnable-2027 globals.css>` fails if they drift.
- Titles go through `title()` (`src/lib/text.ts`). No emoji icons. No individuals named or pictured (student testimonial videos excepted).
- No secrets in this repo. Nothing goes live on lurnable.app without the founder's approval.

## Waves
1. Tracking, Home, Career Assessments, Advisory Programmes (hub, Polymaths, UCP, UEP), Impact & Outcomes, Lurnable for Good, and the Oxford & Cambridge journey
2. The other decision journeys and tools, the Free Tools hub (`/games`) and Quick Decision Quizzes
3. Data & Guides templates
4. Clean-up: news, CUET, blog (out of Google; the best to Clued)
5. Atlas purchase, Country Map, then signed-in areas

```
npm install
npm run dev      # http://localhost:3200
npm run build    # static site in out/
```

## Public feeds (contract v1)
Read-only JSON for Clued, Linkuble and other Lurnable sites: `/feeds/products.json`, `/feeds/tools.json`, `/feeds/pricing.json`, `/feeds/availability.json`. Content lives in `src/lib/catalogue.ts`; Atlas prices and sale state come live from lurnable.ai. When you change a tool on `/games` or a price on a page, change the catalogue too; `npm run check:feeds` fails if they differ. This repo and the feeds are public: published facts only.

Career Explorer, Course Explorer, Shortlist Builder & Country Guides are not public tools (founder, 28 Dec 2026). They are old-app pages: `/course-explorer` and `/career-explorer` are also used by Aalam's students, so never link to them and never redirect them.
