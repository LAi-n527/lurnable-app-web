#!/usr/bin/env python3
"""Turn an approved design board (.dc.html) into a Next.js page.

Usage: dc2tsx.py <design.dc.html> <ComponentName> <out_dir> <links.json>
Writes <out_dir>/<ComponentName>View.tsx (the page markup, a client component)
and <out_dir>/<ComponentName>Logic.tsx (the board's state logic, unchanged).
Prints any link whose text has no entry in links.json.
"""
import html, json, re, sys
from html.parser import HTMLParser

VOID = {"img", "br", "input", "hr", "meta", "link", "source", "area", "col", "wbr"}
SKIP = {"helmet", "script", "style", "title", "head"}
ATTR = {
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex", "colspan": "colSpan", "rowspan": "rowSpan",
    "maxlength": "maxLength", "readonly": "readOnly", "autocomplete": "autoComplete", "viewbox": "viewBox",
    "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin",
    "fill-rule": "fillRule", "clip-rule": "clipRule", "stroke-dasharray": "strokeDasharray",
    "preserveaspectratio": "preserveAspectRatio", "onclick": "onClick", "oninput": "onInput", "onchange": "onChange",
    "srcset": "srcSet", "crossorigin": "crossOrigin", "datetime": "dateTime", "enterkeyhint": "enterKeyHint",
    "inputmode": "inputMode", "required": "required", "autocomplete": "autoComplete", "checked": "defaultChecked", "value": "defaultValue", "selected": "defaultSelected",
    "gradientunits": "gradientUnits", "stop-color": "stopColor", "text-anchor": "textAnchor", "font-size": "fontSize",
    "font-weight": "fontWeight", "dominant-baseline": "dominantBaseline",
}
BIND = re.compile(r"\{\{\s*(.*?)\s*\}\}")


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent, self.kids = tag, attrs, parent, []


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root", [], None)
        self.cur = self.root
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in SKIP:
            self.skip += 1
            return
        if self.skip or tag in ("x-dc", "html", "body"):
            return
        n = Node(tag, attrs, self.cur)
        self.cur.kids.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        if self.skip or tag in SKIP:
            return
        self.cur.kids.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        if tag in SKIP:
            self.skip -= 1
            return
        if self.skip or tag in ("x-dc", "html", "body") or tag in VOID:
            return
        n = self.cur
        while n is not self.root and n.tag != tag:
            n = n.parent
        if n is not self.root:
            self.cur = n.parent

    def handle_data(self, data):
        if self.skip:
            return
        self.cur.kids.append(data)


def text_of(n):
    out = []
    for k in n.kids:
        out.append(k if isinstance(k, str) else text_of(k))
    return "".join(out)


def css_obj(s):
    parts, depth, buf = [], 0, ""
    for ch in s:
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        if ch == ";" and depth == 0:
            parts.append(buf)
            buf = ""
        else:
            buf += ch
    parts.append(buf)
    items = []
    for p in parts:
        if ":" not in p:
            continue
        k, v = p.split(":", 1)
        k, v = k.strip(), v.strip()
        if not k:
            continue
        if not k.startswith("--"):
            k = re.sub(r"-([a-z])", lambda m: m.group(1).upper(), k)
            if k.startswith("Ms"):
                k = "ms" + k[2:]
        items.append(f"{json.dumps(k)}: {json.dumps(v)}")
    return "{{" + ", ".join(items) + "}}"


def attr_val(name, v):
    if v is None:
        return "{true}"
    m = BIND.fullmatch(v.strip())
    if m:
        expr = m.group(1)
        return "{css(" + expr + ")}" if name == "style" else "{" + expr + "}"
    if BIND.search(v):
        tpl = BIND.sub(lambda mm: "${" + mm.group(1) + "}", v.replace("`", "\\`"))
        return ("{css(`" + tpl + "`)}") if name == "style" else ("{`" + tpl + "`}")
    if name == "style":
        return css_obj(v)
    return json.dumps(v)


def text_jsx(t):
    if not BIND.search(t):
        if not t.strip():
            return t if "\n" not in t else " " if t else ""
        if re.search(r"[<>{}&]", t) or t != t.strip():
            return "{" + json.dumps(t) + "}"
        return t
    out, last = [], 0
    for m in BIND.finditer(t):
        if m.start() > last:
            out.append("{" + json.dumps(t[last:m.start()]) + "}")
        out.append("{" + m.group(1) + "}")
        last = m.end()
    if last < len(t):
        out.append("{" + json.dumps(t[last:]) + "}")
    return "".join(out)


class Emit:
    def __init__(self, links):
        self.links, self.missing, self.used = links, set(), set()
        self.loopvars = set()

    def resolve(self, label):
        clean = re.sub(r"\s*[→↓]\s*$", "", label).strip().lower()
        if clean in self.links:
            return self.links[clean]
        for k, v in self.links.items():
            if "|" in k:
                end, start = k.split("|")
                if clean.endswith(end) and clean.startswith(start):
                    return v
        best = None
        for k, v in self.links.items():
            if "|" not in k and len(k) > 2 and clean.endswith(k) and (best is None or len(k) > len(best[0])):
                best = (k, v)
        return best[1] if best else None

    def bound(self, expr):
        for name in re.findall(r"(?<![\w.$'\"])([A-Za-z_$][\w$]*)", expr):
            self.used.add(name)

    def node(self, n):
        if isinstance(n, str):
            for m in BIND.finditer(n):
                self.bound(m.group(1))
            return text_jsx(n)
        a = dict(n.attrs)
        if n.tag == "sc-for":
            lst = BIND.fullmatch(a["list"].strip()).group(1)
            self.bound(lst)
            var = a.get("as", "item")
            self.loopvars.add(var)
            inner = "".join(self.node(k) for k in n.kids)
            return "{(" + lst + ").map((" + var + ": any, __i: number) => (<React.Fragment key={__i}>" + inner + "</React.Fragment>))}"
        if n.tag == "sc-if":
            cond = BIND.fullmatch(a["value"].strip()).group(1)
            self.bound(cond)
            inner = "".join(self.node(k) for k in n.kids)
            return "{(" + cond + ") ? (<>" + inner + "</>) : null}"
        if n.tag == "x-taster":
            self.used.add("Taster")
            style = a.get("style")
            return "<Taster" + (" style=" + css_obj(style) if style else "") + " />"
        if n.tag == "x-save":
            self.used.add("SaveResult")
            self.bound("s")
            return "<SaveResult tool=" + json.dumps(a.get("data-tool", "tool")) + " result={s} />"
        if n.tag == "x-atlas-status":
            self.used.add("AtlasStatus")
            return "<AtlasStatus />"
        if n.tag == "x-google":
            self.used.add("GoogleSignIn")
            return "<GoogleSignIn />"
        if n.tag == "x-atri":
            self.used.add("AtriLauncher")
            return "<AtriLauncher>" + "".join(self.node(k) for k in n.kids) + "</AtriLauncher>"
        if n.tag == "x-buy":
            self.used.add("AtlasBuy")
            return "<AtlasBuy product=" + json.dumps(a.get("data-product", "atlas")) + " />"
        if n.tag == "x-when":
            self.used.add("AtlasWhen")
            inner = "".join(self.node(k) for k in n.kids)
            return "<AtlasWhen when=" + json.dumps(a.get("data-when", "soon")) + ">" + inner + "</AtlasWhen>"
        if n.tag == "x-form":
            self.used.add("FormHost")
            style = a.get("style")
            inner = "".join(self.node(k) for k in n.kids)
            return "<FormHost kind=" + json.dumps(a.get("data-kind", "")) + (" style=" + css_obj(style) if style else "") + ">" + inner + "</FormHost>"
        if n.tag == "a":
            href = a.get("href", "")
            if href == "#" or href.startswith("#") and href != "#top":
                label = re.sub(r"\s+", " ", text_of(n)).strip()
                dyn = BIND.fullmatch(re.sub(r"\s*[→↓]\s*$", "", label))
                if dyn:
                    a["href"] = "{{ linkFor(" + dyn.group(1) + ") }}"
                    self.used.add("linkFor")
                else:
                    target = self.resolve(label)
                    if target:
                        a["href"] = target
                    elif href == "#":
                        self.missing.add(label)
            if re.match(r"https?://", a.get("href", "")) and "target" not in a:
                a["target"] = "_blank"
                a["rel"] = "noopener noreferrer"
        if n.tag == "img" and a.get("src", "").startswith("/_blob/"):
            bid = a["src"].split("/")[-1]
            a["src"] = IMG.get(bid, a["src"])
        parts = []
        for k, v in a.items():
            if k.startswith("hint-") or k == "onsubmit":
                continue
            if k in ("rows", "cols", "size") and v and v.isdigit():
                parts.append(f"{k}={{{v}}}")
                continue
            if v is not None:
                for m in BIND.finditer(v):
                    self.bound(m.group(1))
            name = ATTR.get(k, k)
            # Option values stay plain; a bound select value is controlled (it changes with state).
            if k == "value" and (n.tag == "option" or (n.tag == "select" and v and BIND.fullmatch(v.strip()))):
                name = "value"
            parts.append(f"{name}={attr_val(k, v)}")
        open_ = "<" + n.tag + ("" if not parts else " " + " ".join(parts))
        if n.tag in VOID or (not n.kids and n.tag in ("path", "circle", "rect", "line", "polyline", "polygon", "stop", "ellipse")):
            return open_ + " />"
        return open_ + ">" + "".join(self.node(k) for k in n.kids) + "</" + n.tag + ">"


IMG = {}


def main():
    src, comp, out_dir, links_path = sys.argv[1:5]
    import os
    for f in os.listdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "img")):
        IMG[f.split(".")[0]] = "/img/" + f
    text = open(src, encoding="utf-8").read()
    script = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', text, re.S).group(1)
    p = P()
    p.feed(text)
    links = {k.lower(): v for k, v in json.load(open(links_path)).items()}
    # Enquiries go to the lurnable.ai Front Desk; programme pages name their programme.
    prog = {"UCP": "ucp", "UEP": "uep", "Polymaths": "polymaths", "Advisory": "advisory"}.get(comp)
    if prog:
        links = {k: (v.replace("audience=parent", "programme=" + prog) if "lurnable.ai/ask" in v else v) for k, v in links.items()}
    e = Emit(links)
    body = "".join(e.node(k) for k in p.root.kids)
    keys = sorted(e.used - e.loopvars - {"css", "linkFor", "FormHost", "Taster", "AtlasBuy", "AtlasWhen", "AtriLauncher", "GoogleSignIn", "SaveResult", "AtlasStatus", "true", "false", "null", "undefined", "React", "String", "Math", "JSON"})
    view = f'''"use client";
// Generated from the approved design ({os.path.basename(src)}) by scripts/dc2tsx.py. Edit the design, then regenerate.
/* eslint-disable */
import React from "react";
import {{ css, useBoard }} from "@/lib/board";
import {{ linkFor }} from "@/lib/links";
import {{ FormHost }} from "@/components/FormHost";
import {{ Taster }} from "@/components/Taster";
import {{ AtlasBuy, AtlasWhen }} from "@/components/AtlasSale";
import {{ AtriLauncher }} from "@/components/AtriLauncher";
import {{ GoogleSignIn }} from "@/components/GoogleSignIn";
import {{ SaveResult, AtlasStatus }} from "@/components/FamilyBridge";
import {{ Component as Logic }} from "./{comp}Logic";

export default function {comp}View(props: Record<string, unknown> = {{}}) {{
  const v: any = useBoard(Logic, props);
  const {{ {", ".join(keys)} }} = v;
  return (<>{body}</>);
}}
'''
    logic = "// @ts-nocheck\n// State logic copied unchanged from the approved design board.\nimport { DCLogic } from \"@/lib/board\";\n" + script.strip().replace("class Component", "export class Component", 1) + "\n"
    open(os.path.join(out_dir, comp + "View.tsx"), "w").write(view)
    open(os.path.join(out_dir, comp + "Logic.tsx"), "w").write(logic)
    if e.missing:
        print("UNMAPPED LINKS:", " | ".join(sorted(e.missing)))


main()
