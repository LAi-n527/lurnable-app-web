"""Writes the /ucat/... page folders (school pages from src/lib/medSchools.ts via the view's UCAT_COURSES rule).
Run after scripts/med/build-pages.py. Folders, not a catch-all route, so unbuilt old addresses fall through."""
import json, os, re, shutil
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
d = json.load(open(os.path.join(ROOT, "scripts/tools/data/med2027.json")))
app = os.path.join(ROOT, "src/app/ucat")
for sub in ["medical-schools", "scores", "sjt", "deciles", "2026", "cut-offs", "graduate-entry"]:
    p = os.path.join(app, sub)
    if os.path.isdir(p): shutil.rmtree(p)
def w(rel, body):
    p = os.path.join(app, rel); os.makedirs(p, exist_ok=True)
    open(os.path.join(p, "page.tsx"), "w").write('import * as U from "@/views/UcatPages";\n' + body + "export const metadata = p.metadata;\nexport default p.Page;\n")
n = 0
for prog in d["programmes"]:
    if "UCAT" not in (prog["admission_tests"] or ""): continue
    code = (prog["ucas_code"] or "").lower() or "-".join(prog["canonical_programme_slug"].split("-")[-2:])
    slug = prog["institution_slug"] + "-" + code
    w("medical-schools/" + slug, f"const p = U.ucatSchoolPage({json.dumps(slug)});\n"); n += 1
w("medical-schools", "const p = U.ucatIndexPage();\n")
for b in ["1600-1690", "1700-1790", "1800-1890", "1900-1990", "2000-2090", "2100-2190", "2200-2290", "2300-2390", "2400-plus"]:
    w("scores/" + b, f"const p = U.ucatScorePage({json.dumps(b)});\n")
w("sjt", "const p = U.ucatSjtPage();\n")
for b in range(1, 5): w(f"sjt/band-{b}", f"const p = U.ucatSjtPage({b});\n")
w("deciles", "const p = U.ucatDecilesPage();\n"); w("2026", "const p = U.ucat2026Page();\n")
w("cut-offs", "const p = U.ucatCutoffsPage();\n"); w("graduate-entry", "const p = U.ucatGradPage();\n")
print("school pages", n)
