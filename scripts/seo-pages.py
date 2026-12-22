"""Adds share previews (withSeo) to every page's metadata, and tool search data (toolLd) to every page
that has a FAQ. Safe to run again: pages already done are left alone. Run after building pages."""
import glob, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
done = 0
for p in glob.glob(f"{ROOT}/src/app/**/page.tsx", recursive=True):
    s = open(p).read()
    if "export const metadata: Metadata = {" not in s or "withSeo(" in s:
        continue
    i = s.index("export const metadata: Metadata = {")
    j = s.index("\n};", i)
    s = s[:i] + s[i:j].replace("export const metadata: Metadata = {", "export const metadata: Metadata = withSeo({", 1) + "\n});" + s[j + 3:]
    imp = 'import { withSeo, toolLd } from "@/lib/seo";' if "JSON.stringify(faq)" in s else 'import { withSeo } from "@/lib/seo";'
    s = s.replace('import type { Metadata } from "next";', 'import type { Metadata } from "next";\n' + imp, 1)
    s = s.replace('<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />',
                  '<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />\n'
                  '      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolLd(metadata)) }} />')
    open(p, "w").write(s)
    done += 1
print("pages updated:", done)
