"""Builds public/sitemap.xml (an index) and public/sitemap-pages.xml for lurnable.app.

Lists only pages we keep: the rebuilt pages in this site, plus the detail pages still served by
the old app (college profiles, medical schools, UCAT, IIM Observatory, comparisons, exams...).
Redirected pages (src/lib/redirects.ts), news, blog, CUET programme pages and post-16 provider
pages are left out. Grammar schools have their own sitemap (src/app/sitemap-grammar-schools.xml).

Run: python3 scripts/build-sitemap.py public/sitemap-pages.xml  (the current file keeps the old app's pages)
"""
import datetime, json, os, re, sys
from xml.sax.saxutils import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://lurnable.app"
TODAY = datetime.date.today().isoformat()

# Internal template folders: their pages are served at public addresses by src/proxy.ts (added below)
INTERNAL = {"api", "feeds", "cuet-lists", "cuet-template", "schools-template", "compare-pages"}

# 1. Rebuilt pages in this site (static routes with a page.tsx)
pages = set()
for d, _, files in os.walk(os.path.join(ROOT, "src/app")):
    if "page.tsx" in files:
        rel = os.path.relpath(d, os.path.join(ROOT, "src/app"))
        if "[" in rel or rel.split("/")[0] in INTERNAL:
            continue
        pages.add("/" if rel == "." else "/" + rel)

# 2. Pages the old app still serves (from its sitemap code and its static sitemap file)
for src in sys.argv[1:]:
    text = open(src).read()
    found = re.findall(r"<loc>https?://[^/<]+([^<]*)</loc>", text) or text.split()
    pages.update(p.strip() or "/" for p in found if p.strip().startswith("/") or p.strip() == "")

# 3. College profile pages (ids from the College Selector data)
colleges = json.load(open(os.path.join(ROOT, "scripts/tools/data/college-ids.json")))
for uni, ids in colleges.items():
    pages.update(f"/colleges/{uni}/{i}" for i in ids)

# 3b. Every medicine course page (the old app generates them from the 2027 course list)
med = json.load(open(os.path.join(ROOT, "scripts/tools/data/med2027.json")))
pages.update(p["canonical_url"].replace(BASE, "") for p in med["programmes"])

# 4. Kept pages the old app serves that aren't in its sitemap: Country Map, hubs, legal pages
pages.update(["/where-to-study", "/grammar-schools", "/contact", "/data-sources", "/privacy-policy",
              "/terms-of-service", "/cookie-policy", "/intellectual-property"])

# 5. Public addresses of template pages that Google may index (29 Dec 2026). CUET course, university, area &
# paper pages and post-16 provider pages stay noindex; grammar pages are in their own sitemap.
CUET_INDEXED = ["/cuet/universities", "/cuet/families", "/cuet/check-eligibility", "/cuet/paper-planner", "/cuet/compare"]
pairs = re.findall(r'P\("([a-z0-9-]+-vs-[a-z0-9-]+)"', open(os.path.join(ROOT, "src/lib/uniCompare.ts")).read())
pages.update("/compare/" + s for s in pairs)
pages.update(CUET_INDEXED)

# Drop redirected and hidden pages
red = open(os.path.join(ROOT, "src/lib/redirects.ts")).read()
exact, prefix, regex = set(), [], []
for s in re.findall(r'r\("([^"]+)"', red):
    if s.endswith("/:path*"):
        prefix.append(s[: -len("/:path*")] + "/")
    elif "(" in s:
        regex.append(re.compile("^" + re.sub(r":\w+\(([^)]*)\)", r"(\1)", s) + "$"))
    else:
        exact.add(s)
drop_prefix = prefix + ["/cuet/", "/post-16/provider/", "/auth", "/school", "/api", "/dashboard",
                        "/admin", "/hub/", "/grammar-schools/", "/alumni"]


def keep(p):
    p = p.split("?")[0].split("#")[0]
    if p in CUET_INDEXED:
        return True
    if p in exact or any(p.startswith(x) for x in drop_prefix) or any(r.match(p) for r in regex):
        return False
    return True


urls = sorted({p.split("?")[0] for p in pages if keep(p)})
with open(os.path.join(ROOT, "public/sitemap-pages.xml"), "w") as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for p in urls:
        f.write(f"  <url><loc>{escape(BASE + (p if p != '/' else '/'))}</loc><lastmod>{TODAY}</lastmod></url>\n")
    f.write("</urlset>\n")
with open(os.path.join(ROOT, "public/sitemap.xml"), "w") as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for name in ["sitemap-pages.xml", "sitemap-grammar-schools.xml", "where-to-study/sitemap.xml"]:
        f.write(f"  <sitemap><loc>{BASE}/{name}</loc><lastmod>{TODAY}</lastmod></sitemap>\n")
    f.write("</sitemapindex>\n")
print(len(urls), "pages in sitemap-pages.xml")
