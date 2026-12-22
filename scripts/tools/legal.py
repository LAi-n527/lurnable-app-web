"""Builds the legal & contact pages (Privacy, Terms, Cookies, Data Sources, Contact) in the new design.

Legal text is kept word for word from the old pages (rendered from their source into
scripts/tools/legal/*.txt). The only content change is the agreed list of covered sites (22 Dec 2026).
Headings are put in Title Case with "&". Header and footer come from the approved template designs/Tool.dc.html.
Run: python3 scripts/tools/legal.py
"""
import html, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "scripts/tools/specs"))
from tc import tc as _tc  # noqa: E402


def tc(t):
    """Old headings say "Of", "And"...: lower those first so Title Case & the "&" rule apply."""
    return _tc(re.sub(r"(?<=\s)(And|Of|To|In|On|At|For|By|The|An|Or|With)\b", lambda m: m.group(1).lower(), t))

TPL = open(f"{ROOT}/designs/Tool.dc.html").read().split("\n")
HEAD = "\n".join(TPL[:37])            # doc head, styles, top bar & nav
FOOT = "\n".join(TPL[104:])           # footer, back-to-top, script
SRC = f"{ROOT}/scripts/tools/legal"

SITES_OLD = [
    "lurnable.com, lurnable.app, lurnable.education, healthuble.com, https://atri.chat, https://skilluble.com, and https://launchable.careers",
    "lurnable.com, lurnable.app, lurnable.education, healthuble.com, atri.chat, skilluble.com, and launchable.careers",
]
SITES_NEW = ("lurnable.com, lurnable.app, lurnable.ai, lurnable.education, healthuble.com, atri.chat, "
             "skilluble.com, linkuble.com, and clued.media")

CSS = """<style>
.legal{max-width:820px}
.legal h2{font-size:24px;font-weight:800;margin:34px 0 10px;scroll-margin-top:20px}
.legal h3{font-size:17px;font-weight:800;margin:18px 0 6px}
.legal p,.legal li{font-size:16px;line-height:1.7;color:#4a4470;margin:0 0 10px}
.legal ul,.legal ol{padding-left:22px;margin:0 0 12px}
.legal a{color:#4f46e5;font-weight:700}
.legal b{color:#1e174d}
.legal table{width:100%;border-collapse:collapse;margin:8px 0 16px;font-size:15px}
.legal td,.legal th{border-bottom:1px solid #eeecf6;padding:10px 8px;text-align:left;vertical-align:top}
.legal th{color:#1e174d}
.toc a{color:#1e174d;font-weight:600;font-size:14px}
</style>"""


def hero(crumb, h1a, h1b, sub, badges):
    b = "".join(
        f'<span style="{"background:#c8f560;color:#1e174d;font-weight:800" if i == 0 else "border:1px solid #3a3270;color:#fff;font-weight:700"};font-size:13px;border-radius:99px;padding:7px 12px">{x}</span>'
        for i, x in enumerate(badges))
    return f"""
<div class="wrap" style="padding-top:30px;padding-bottom:44px">
<div style="font-size:14px;color:#c9c3ec"><a href="/" style="color:#c9c3ec">Lurnable</a> › <span style="color:#fff">{crumb}</span></div>
<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;margin-top:14px">
<div style="flex:1 1 560px;min-width:0"><h1 style="color:#fff;font-size:50px;line-height:1.06;font-weight:800">{h1a} <span style="color:#c8f560">{h1b}</span></h1>
<p style="color:#c9c3ec;font-size:18px;margin:12px 0 0;max-width:640px">{sub}</p></div>
<div style="display:flex;flex-wrap:wrap;gap:8px">{b}</div>
</div>
</div>
</header>
"""


def article(body):
    """Body text → article with numbered anchors and an On This Page list."""
    for old in SITES_OLD:
        body = body.replace(old, SITES_NEW)
    assert "launchable" not in body.lower()
    toc = []

    def h2(m):
        title = tc(html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip())
        sid = "s" + str(len(toc) + 1)
        toc.append((sid, title))
        return f'<h2 id="{sid}">{html.escape(title)}</h2>'
    body = re.sub(r"<h2>(.*?)</h2>", h2, body)
    body = re.sub(r"<h3>(.*?)</h3>", lambda m: "<h3>" + html.escape(tc(html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip())) + "</h3>", body)
    # bare text lines (no tag) become paragraphs
    body = "\n".join(l if l.startswith("<") else f"<p>{l}</p>" for l in body.split("\n") if l.strip())
    links = "".join(f'<a href="#{i}">{html.escape(t)}</a>' for i, t in toc)
    return f"""
<section class="wrap" style="padding-top:36px;padding-bottom:52px">
<div style="display:flex;flex-wrap:wrap;gap:36px;align-items:flex-start">
<nav class="toc" aria-label="On This Page" style="flex:0 1 260px;min-width:0;background:#f7f6fc;border-radius:18px;padding:20px;display:flex;flex-direction:column;gap:9px;position:sticky;top:20px">
<div style="font-size:14px;font-weight:800;color:#4f46e5">On This Page</div>{links}</nav>
<article class="legal" style="flex:1 1 520px;min-width:0">{body}</article>
</div>
</section>
"""


def write(comp, slug, title, desc, doc, plain_title):
    page = HEAD.replace("</style>", "</style>\n" + CSS, 1) + doc + FOOT
    page = re.sub(r"<title>.*?</title>", f"<title>{html.escape(plain_title)} · Lurnable.app</title>", page, count=1)
    # nav: no menu item is the current page here
    page = page.replace('<a href="#" style="color:#c8f560">Free Tools</a>', '<a href="#" style="color:#fff">Free Tools</a>')
    open(f"{ROOT}/designs/{comp}.dc.html", "w").write(page)
    r = subprocess.run(["python3", f"{ROOT}/scripts/dc2tsx.py", f"{ROOT}/designs/{comp}.dc.html", comp,
                        f"{ROOT}/src/views", f"{ROOT}/scripts/links.json"], capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr)
    if r.stdout.strip():
        print(comp, r.stdout.strip())
    os.makedirs(f"{ROOT}/src/app/{slug}", exist_ok=True)
    open(f"{ROOT}/src/app/{slug}/page.tsx", "w").write(f'''import type {{ Metadata }} from "next";
import View from "@/views/{comp}View";

export const metadata: Metadata = {{
  title: {{ absolute: {json.dumps(title)} }},
  description: {json.dumps(desc)},
  alternates: {{ canonical: "https://lurnable.app/{slug}" }},
}};

export default function Page() {{
  return <View />;
}}
''')


def legal(comp, slug, name, h1a, h1b, sub, updated, desc):
    text = open(f"{SRC}/{name}.txt").read()
    text = re.sub(r"^<h1>.*?</h1>(<p>.*?</p>)*", "", text.strip(), count=1)  # old hero
    write(comp, slug, f"{h1a} {h1b} · Lurnable", desc,
          hero(f"{h1a} {h1b}", h1a, h1b, sub, [updated, "Lurnable Ltd · England & Wales"]) + article(text),
          f"{h1a} {h1b}")


legal("Privacy", "privacy-policy", "privacy", "Privacy", "Policy",
      "How We Collect, Use & Protect Your Personal Information.", "Last Updated: December 2026",
      "How Lurnable collects, uses and protects personal data, including children's data, and your rights under UK GDPR.")
legal("Terms", "terms-of-service", "terms", "Terms of", "Service",
      "The Terms for Using Lurnable's Websites, Tools & Programmes.", "Last Updated: December 2026",
      "The terms and conditions for using Lurnable's websites, free tools, assessments and advisory programmes.")
legal("Cookies", "cookie-policy", "cookie", "Cookie", "Policy",
      "How We Use Cookies & Similar Technologies, & How to Manage Them.", "Last Updated: May 2026",
      "How Lurnable uses cookies and similar technologies, and how to manage your cookie preferences.")

# Data Sources: built from the live data registry (every official figure the free tools use)
reg = json.load(open(f"{ROOT}/data-registry.json"))
links = json.load(open(f"{ROOT}/scripts/links.json"))
names = {}
for label, path in links.items():
    names.setdefault(path, label)
names.update({
    "/student-finance-calculator": "Student Finance Calculator", "/cost-of-living": "Cost of Living Calculator",
    "/university-roi": "Is My Degree Worth It?", "/oxford-calculator": "Oxford Admissions Calculator",
    "/oxbridge-observatory": "Oxbridge Observatory", "/cambridge-calculator": "Cambridge Admissions Calculator",
    "/lse-calculator": "LSE Admissions Calculator", "/imperial-calculator": "Imperial Admissions Calculator",
    "/ivy-calculator": "Ivy League Admissions Calculator", "/medicine-chances": "Medicine Application Planner",
    "/iit-predictor": "IIT Predictor", "/iim-predictor": "Possible IIM Routes", "/entrance-exams": "Entrance Exams",
    "/cuet": "CUET Hub", "/ucas-points-calculator": "UCAS Points Calculator",
    "/oxbridge-college-explorer": "Oxford College Explorer",
              "/oxbridge-college-explorer/cambridge": "Cambridge College Explorer"})


def used_in(t):
    return "<br>".join(f'<a href="{x.strip()}">{html.escape(names.get(x.strip(), x.strip()))}</a>' for x in t.split(","))


rows = "".join(
    f'<tr><td><b>{html.escape(s["data"])}</b></td><td>{used_in(s["tool"])}</td>'
    f'<td>{html.escape(s["cycle"])}</td><td><a href="{s["source"]}">View</a></td></tr>'
    for s in reg["sources"])
ds_body = f"""<h2>How We Use Sources</h2>
<h3>Prefer Primary Sources</h3><p>Government, regulator and research sources are preferred where they cover the question.</p>
<h3>Keep Attribution Visible</h3><p>Each listed source includes its source link, licence or attribution note where relevant.</p>
<h3>Separate Source From Interpretation</h3><p>Lurnable may transform or combine data; derived scores and explanations are not statements made by the provider.</p>
<h3>Treat Freshness as Contextual</h3><p>Publication dates, coverage and definitions vary. Check the relevant official source before relying on a time-sensitive detail.</p>
<h2>Sources Behind the Free Tools</h2>
<p>Every official figure our free tools use, the cycle it covers and where it comes from. We check each source monthly and update the tool when a new cycle is published.</p>
<table><thead><tr><th>Data</th><th>Used In</th><th>Cycle</th><th>Source</th></tr></thead><tbody>{rows}</tbody></table>
<p>Last checked: {reg["updated"]}. Tool-specific source notes and official pages take precedence where a dataset has changed, been withdrawn or uses a different definition.</p>"""
write("DataSources", "data-sources", "Data Sources & Evidence Method · Lurnable",
      "The official sources behind Lurnable's free tools: what each tool uses, the cycle it covers and how we keep it current.",
      hero("Data Sources", "Data Sources &amp;", "Evidence Method", "The Official Figures Behind Our Free Tools & How We Keep Them Current.",
           [f"Checked Monthly", f"{len(reg['sources'])} Official Sources"]) + article(ds_body), "Data Sources & Evidence Method")

# Contact
card = lambda tag, h, p, a, href, bg: f'''<div style="flex:1 1 260px;min-width:0;background:{bg};border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:8px">
<div style="font-size:14px;font-weight:800;color:#4f46e5">{tag}</div><h3 style="font-size:22px">{h}</h3><p style="margin:0;font-size:15px">{p}</p>
<a href="{href}" style="margin-top:auto;background:#1e174d;color:#fff;padding:12px 16px;border-radius:12px;font-weight:800;text-align:center">{a}</a></div>'''
contact = f"""
<section class="wrap" style="padding-top:36px;padding-bottom:52px">
<div style="display:flex;flex-wrap:wrap;gap:16px">
{card("Front Desk", "Book a Free Consultation", "Tell Us What You're Deciding & We'll Point You to the Right Next Step.", "Book a Free Consultation", "https://lurnable.ai/ask?source=lurnable.app&amp;audience=parent", "#eef0ff")}
{card("WhatsApp", "+44 7830 850845", "Quick Responses for Guidance Questions.", "Message Us on WhatsApp", "https://wa.me/447830850845", "#f7f6fc")}
{card("Email", "info@lurnable.com", "For Partnerships, Platform Support or General Questions.", "Email Us", "mailto:info@lurnable.com", "#f7f6fc")}
</div>
<div style="margin-top:16px;border:1.5px solid #eeecf6;border-radius:20px;padding:20px 22px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center">
<div><div style="font-size:14px;font-weight:800;color:#3d5a00">For Schools & Universities</div><div style="font-weight:800;color:#1e174d;font-size:17px">Lurnable for Institutions Lives on Lurnable.ai</div></div>
<a href="https://lurnable.ai" style="background:#c8f560;color:#1e174d;padding:12px 16px;border-radius:12px;font-weight:800">Visit Lurnable.ai</a></div>
</section>
"""
write("Contact", "contact", "Contact Lurnable · Talk to Us About Your Next Step",
      "Contact Lurnable: book a free consultation, message us on WhatsApp on +44 7830 850845, or email info@lurnable.com.",
      hero("Contact", "Let's Talk About", "Your Next Step", "Book a Free Consultation, Message Us on WhatsApp or Send Us an Email.",
           ["Free Consultation", "UK & India"]) + contact, "Contact")
subprocess.run(["python3", f"{ROOT}/scripts/seo-pages.py"])
print("done")
