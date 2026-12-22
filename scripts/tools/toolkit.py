"""Shared builder for lurnable.app tool pages.

Each tool is a small spec (see tools/*.py). build(spec) writes the design board
from the approved template (designs/Tool.dc.html), converts it to a page with
scripts/dc2tsx.py, and writes src/app/<slug>/page.tsx with its metadata.
"""
import json, os, re, subprocess, html

ROOT = '/home/claude/lurnable-app-web'
TPL = open(f'{ROOT}/designs/Tool.dc.html').read()
CHECKED = '22 Dec 2026'

LBL = 'display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:700;color:#1e174d'
SEL = 'border:1.5px solid #e2dff2;border-radius:12px;padding:12px;font:500 15px Figtree,sans-serif;background:#fff;color:#1e174d;width:100%;box-sizing:border-box'
PROG = {
    'UCP': ('#eef0ff', '#4f46e5', '/ucp', 'ucp'),
    'UEP': ('#fdeceb', '#b42318', '/uep', 'uep'),
    'Polymaths': ('#effcd2', '#3d5a00', '/polymaths', 'polymaths'),
    'Advisory': ('#fef6e1', '#8a5a00', '/advisory', 'advisory'),
}
CARD_BG = ['#eef0ff', '#effcd2', '#fef6e1']


def esc(t):
    return t.replace('&', '&amp;').replace('&amp;amp;', '&amp;')


def field_html(f):
    k = f['k']
    label = esc(f['label'])
    if f['type'] == 'select':
        inner = (f'<label style="{LBL}">{label}<select onChange="{{{{ ch_{k} }}}}" value="{{{{ val_{k} }}}}" style="{SEL}">'
                 f'<sc-for list="{{{{ opts_{k} }}}}" as="o"><option value="{{{{ o.v }}}}">{{{{ o.l }}}}</option></sc-for></select></label>')
    elif f['type'] == 'chips':
        inner = (f'<div style="{LBL}">{label}<div style="display:flex;flex-wrap:wrap;gap:8px">'
                 f'<sc-for list="{{{{ chips_{k} }}}}" as="c"><button type="button" onClick="{{{{ c.pick }}}}" style="{{{{ c.style }}}}">{{{{ c.label }}}}</button></sc-for></div></div>')
    elif f['type'] == 'number':
        ph = f.get('ph', '')
        inner = (f'<label style="{LBL}">{label}<input type="number" inputmode="numeric" min="0" placeholder="{ph}" value="{{{{ val_{k} }}}}" onInput="{{{{ ch_{k} }}}}" style="{SEL}"></label>')
    elif f['type'] == 'multi':
        inner = (f'<div style="{LBL}">{label}<div style="display:flex;flex-wrap:wrap;gap:8px">'
                 f'<sc-for list="{{{{ chips_{k} }}}}" as="c"><button type="button" onClick="{{{{ c.pick }}}}" style="{{{{ c.style }}}}">{{{{ c.label }}}}</button></sc-for></div></div>')
    elif f['type'] == 'text':
        ph = f.get('ph', '')
        inner = (f'<label style="{LBL}">{label}<input type="text" placeholder="{ph}" value="{{{{ val_{k} }}}}" onInput="{{{{ ch_{k} }}}}" style="{SEL}"></label>')
    elif f['type'] == 'quiz':
        Q = f'quiz_{k}'
        inner = (f'<div style="display:flex;flex-direction:column;gap:12px">'
                 f'<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:14px;font-weight:800;color:#4f46e5"><span>Question {{{{ {Q}.n }}}} of {{{{ {Q}.total }}}}</span>'
                 f'<sc-if value="{{{{ {Q}.canBack }}}}" hint-placeholder-val="{{{{ true }}}}"><button type="button" onClick="{{{{ {Q}.back }}}}" style="border:0;background:none;color:#1e174d;font:800 14px Figtree,sans-serif;cursor:pointer">← Back</button></sc-if></div>'
                 f'<span style="display:block;height:8px;border-radius:99px;background:#eeecf6;overflow:hidden"><span style="{{{{ {Q}.bar }}}}"></span></span>'
                 f'<sc-if value="{{{{ {Q}.asking }}}}" hint-placeholder-val="{{{{ true }}}}"><div style="display:flex;flex-direction:column;gap:10px"><h3 style="font-size:22px;font-weight:800">{{{{ {Q}.title }}}}</h3>'
                 f'<sc-for list="{{{{ {Q}.opts }}}}" as="o"><button type="button" onClick="{{{{ o.pick }}}}" style="text-align:left;border:1.5px solid #e2dff2;background:#fff;border-radius:14px;padding:12px 14px;cursor:pointer;display:flex;flex-direction:column;gap:2px;font-family:Figtree,sans-serif;color:#1e174d"><b style="font-size:15px">{{{{ o.label }}}}</b><span style="font-size:13px;color:#6b6690">{{{{ o.desc }}}}</span></button></sc-for></div></sc-if>'
                 f'<sc-if value="{{{{ {Q}.done }}}}" hint-placeholder-val="{{{{ false }}}}"><div style="display:flex;flex-direction:column;gap:10px"><h3 style="font-size:22px;font-weight:800">All Done</h3><p style="font-size:15px;margin:0">Your Result Is Ready.</p><button type="button" onClick="{{{{ {Q}.restart }}}}" style="align-self:flex-start;border:1.5px solid #1e174d;background:#fff;color:#1e174d;border-radius:12px;padding:10px 16px;font:800 14px Figtree,sans-serif;cursor:pointer">Start Again</button></div></sc-if>'
                 f'</div>')
    else:
        raise ValueError(f['type'])
    if f.get('hint'):
        inner = inner[:-len('</label>')] + f'<span style="font-size:12px;font-weight:500;color:#6b6690">{esc(f["hint"])}</span></label>' if inner.endswith('</label>') else inner[:-len('</div>')] + f'<span style="font-size:12px;font-weight:500;color:#6b6690">{esc(f["hint"])}</span></div>'
    if f.get('when'):
        inner = f'<sc-if value="{{{{ show_{k} }}}}" hint-placeholder-val="{{{{ true }}}}">{inner}</sc-if>'
    return inner


RESULT = '''<div style="flex:1.4 1 460px;min-width:0;background:#f7f6fc;border-radius:22px;padding:24px;display:flex;flex-direction:column;gap:14px">
<div style="font-size:14px;font-weight:800;color:#3d5a00">Step 2 · {step2}</div>
<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px"><h2 style="font-size:26px;font-weight:800">{{{{ s.title }}}}</h2><sc-if value="{{{{ s.hasBand }}}}" hint-placeholder-val="{{{{ true }}}}"><span style="{{{{ s.bandStyle }}}}">{{{{ s.band }}}}</span></sc-if></div>
<sc-if value="{{{{ s.hasLead }}}}" hint-placeholder-val="{{{{ true }}}}"><p style="font-size:15px;margin:0;color:#1e174d">{{{{ s.lead }}}}</p></sc-if>
<sc-if value="{{{{ s.hasStats }}}}" hint-placeholder-val="{{{{ true }}}}"><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"><sc-for list="{{{{ s.stats }}}}" as="t"><div style="background:#fff;border-radius:14px;padding:14px;min-width:0"><div style="font:800 24px 'Bricolage Grotesque',sans-serif;color:#1e174d;overflow-wrap:anywhere">{{{{ t.value }}}}</div><div style="font-size:13px;font-weight:700;color:#1e174d">{{{{ t.label }}}}</div><div style="font-size:12px;color:#6b6690;margin-top:2px">{{{{ t.note }}}}</div></div></sc-for></div></sc-if>
<sc-if value="{{{{ s.hasBars }}}}" hint-placeholder-val="{{{{ true }}}}"><div style="background:#fff;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:10px">
<div style="font-size:14px;font-weight:800;color:#1e174d">{{{{ s.barsTitle }}}}</div>
<sc-for list="{{{{ s.bars }}}}" as="b"><div style="display:grid;grid-template-columns:minmax(0,150px) 1fr auto;gap:10px;align-items:center;font-size:14px;color:#1e174d"><span style="font-weight:700;min-width:0">{{{{ b.label }}}}</span><span style="height:12px;border-radius:99px;background:#eeecf6;overflow:hidden"><span style="{{{{ b.bar }}}}"></span></span><b>{{{{ b.value }}}}</b></div></sc-for>
</div></sc-if>
<sc-if value="{{{{ s.hasRows }}}}" hint-placeholder-val="{{{{ true }}}}"><div style="background:#fff;border-radius:14px;padding:6px 16px;display:flex;flex-direction:column">
<sc-for list="{{{{ s.rows }}}}" as="r"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 14px;padding:11px 0;border-bottom:1px solid #f0eef8;font-size:14px;color:#1e174d"><span style="font-weight:700;min-width:0;flex:1 1 180px"><a href="{{{{ r.h }}}}" style="color:#1e174d">{{{{ r.a }}}}</a><span style="display:block;font-size:12px;font-weight:500;color:#6b6690">{{{{ r.n }}}}</span></span><span style="{{{{ r.bs }}}}">{{{{ r.b }}}}</span></div></sc-for>
</div></sc-if>
<sc-if value="{{{{ s.hasList }}}}" hint-placeholder-val="{{{{ true }}}}"><div style="background:#fff;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px">
<div style="font-size:14px;font-weight:800;color:#1e174d">{{{{ s.listTitle }}}}</div>
<sc-for list="{{{{ s.list }}}}" as="li"><div style="display:flex;gap:10px;font-size:14px;color:#1e174d"><span style="flex:none;width:8px;height:8px;border-radius:99px;background:#c8f560;margin-top:7px;border:1px solid #3d5a00"></span><span>{{{{ li }}}}</span></div></sc-for>
</div></sc-if>
<p style="font-size:12px;margin:0;color:#6b6690">{{{{ source }}}}</p>
</div>'''

LOGIC = '''class Component extends DCLogic {
constructor(p){ super(p); this.state = __INIT__; }
renderVals() {
const st = this.state;
const CHECKED = '__CHECKED__';
const F = __FIELDS__;
const on = 'border:1.5px solid #1e174d;background:#1e174d;color:#fff;border-radius:12px;padding:10px 14px;font:800 14px Figtree,sans-serif;cursor:pointer';
const off = 'border:1.5px solid #e2dff2;background:#fff;color:#1e174d;border-radius:12px;padding:10px 14px;font:700 14px Figtree,sans-serif;cursor:pointer';
const gbp = (n) => '£' + Math.round(n).toLocaleString('en-GB');
const pct = (n, d) => (n).toFixed(d == null ? 0 : d) + '%';
const barStyle = (v, max, c) => 'display:block;height:100%;border-radius:99px;background:' + (c || '#4f46e5') + ';width:' + Math.max(2, Math.round(100 * v / (max || 1))) + '%';
const BANDS = { Strong: 'background:#effcd2;color:#3d5a00', Possible: 'background:#fef6e1;color:#8a5a00', Reach: 'background:#fdeceb;color:#b42318' };
const bandStyle = (b) => (BANDS[b] || 'background:#eef0ff;color:#4f46e5') + ';border-radius:99px;padding:6px 12px;font:800 13px Figtree,sans-serif';
const out = { checked: CHECKED };
F.forEach(f => {
  const k = f.k;
  if (f.when) out['show_' + k] = f.when[1].indexOf(st[f.when[0]]) >= 0;
  if (f.type === 'select') { out['opts_' + k] = f.opts.filter(o => !f.filterBy || o[2] === st[f.filterBy]).map(o => ({ v: String(o[0]), l: o[1] })); out['val_' + k] = String(st[k]); out['ch_' + k] = (e) => this.setState({ [k]: f.num ? Number(e.target.value) : e.target.value }); }
  if (f.type === 'chips') out['chips_' + k] = f.opts.map(o => ({ label: o[1], style: st[k] === o[0] ? on : off, pick: () => this.setState({ [k]: o[0] }) }));
  if (f.type === 'quiz') { const QS = f.qs.concat(f.extra ? (f.extra[(f.clusterOf || {})[st[f.subjKey]]] || []) : []); const A = st[k] || []; const N = QS.length; const done = A.length >= N; const q = QS[Math.min(A.length, N - 1)];
    out['quiz_' + k] = { n: Math.min(A.length + 1, N), total: N, asking: !done, done, title: q.t, canBack: A.length > 0,
      bar: 'display:block;height:100%;border-radius:99px;background:#4f46e5;width:' + Math.round(100 * A.length / N) + '%',
      back: () => this.setState({ [k]: A.slice(0, -1) }), restart: () => this.setState({ [k]: [] }),
      opts: q.opts.map(o => ({ label: o[1], desc: o[2] || '', pick: () => this.setState({ [k]: A.concat([o[0]]) }) })) }; }
  if (f.type === 'multi') { const cur = st[k] || []; out['chips_' + k] = f.opts.filter(o => !f.filterBy || o[2] === st[f.filterBy]).map(o => ({ label: o[1], style: cur.indexOf(o[0]) >= 0 ? on : off, pick: () => this.setState({ [k]: cur.indexOf(o[0]) >= 0 ? cur.filter(x => x !== o[0]) : cur.concat([o[0]]) }) })); }
  if (f.type === 'text') { out['val_' + k] = st[k] || ''; out['ch_' + k] = (e) => this.setState({ [k]: e.target.value }); }
  if (f.type === 'number') { out['val_' + k] = st[k] === '' || st[k] == null ? '' : String(st[k]); out['ch_' + k] = (e) => this.setState({ [k]: e.target.value === '' ? '' : Number(e.target.value) }); }
});
const self = this; const cache = this._c || (this._c = {});
const get = (url) => { if (typeof window === 'undefined') return null; if (!(url in cache)) { cache[url] = null; fetch(url).then(r => r.json()).then(j => { cache[url] = j; self.setState({ _t: Date.now() }); }).catch(() => { cache[url] = { error: true }; self.setState({ _t: Date.now() }); }); } return cache[url]; };
const H = { gbp, pct, barStyle, bandStyle, get };
const s = (function (st, H) {
__COMPUTE__
})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; if (!r.h) r.h = undefined; });
out.s = s;
out.source = 'Sources: ' + __SOURCE__ + ' Checked ' + CHECKED + '.';
return out;
}
}
'''


def build(spec):
    comp = spec['comp']
    src = TPL
    # header
    h0 = src.find('<div class="wrap" style="padding-top:30px;padding-bottom:44px">'); h1 = src.find('</header>')
    a, b = spec['h1']
    badges = ''.join(
        f'<span style="{"background:#c8f560;color:#1e174d;font-size:13px;font-weight:800" if i == 0 else "border:1px solid #3a3270;color:#fff;font-size:13px;font-weight:700"};border-radius:99px;padding:7px 12px">{esc(t)}</span>'
        for i, t in enumerate(['Free · No Sign-Up'] + spec.get('badges', []) + ['Checked {{ checked }}']))
    src = src[:h0] + f'''<div class="wrap" style="padding-top:30px;padding-bottom:44px">
<div style="font-size:14px;color:#c9c3ec"><a href="/games" style="color:#c9c3ec">Free Tools</a> › <a href="/games" style="color:#c9c3ec">{esc(spec['group'])}</a> › <span style="color:#fff">{esc(spec['crumb'])}</span></div>
<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;margin-top:14px">
<div style="flex:1 1 560px;min-width:0"><h1 style="color:#fff;font-size:50px;line-height:1.06;font-weight:800">{esc(a)}<span style="color:#c8f560">{esc(b)}</span></h1>
<p style="color:#c9c3ec;font-size:18px;margin:12px 0 0;max-width:620px">{esc(spec['sub'])}</p></div>
<div style="display:flex;flex-wrap:wrap;gap:8px">{badges}</div>
</div>
</div>
''' + src[h1:]
    # main
    m0 = src.find('<section class="wrap" style="padding-top:36px">'); m1 = src.find('<section class="wrap" style="padding-top:40px">', m0)
    note = f'<div style="background:#fef6e1;border-radius:14px;padding:12px 16px;font-size:14px;color:#1e174d"><b>Good to Know:</b> {esc(spec["note"])}</div>' if spec.get('note') else ''
    fields = '\n'.join(field_html(f) for f in spec['fields'])
    main = f'''<section class="wrap" style="padding-top:36px">
{note}
<div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:14px">
<div style="flex:1 1 360px;min-width:0;border:1.5px solid #eeecf6;border-radius:22px;padding:24px;display:flex;flex-direction:column;gap:16px;align-self:flex-start">
<div><div style="font-size:14px;font-weight:800;color:#4f46e5">Step 1</div><h2 style="font-size:26px;font-weight:800;margin-top:4px">{esc(spec.get('step1', 'Your Details'))}</h2></div>
{fields}
</div>
{RESULT.format(step2=esc(spec.get('step2', 'Your Result')))}
</div>
</section>

'''
    src = src[:m0] + main + src[m1:]
    # next step + programme
    nk, nt, nd, nh, nc = spec['next']
    pname, phead, pdesc = spec['prog']
    pbg, pink, phref, pslug = PROG[pname]
    n0 = src.find('<div style="font-size:14px;font-weight:800;color:#b42318">Your Next Step</div>')
    n1 = src.find('</section>', n0)
    src = src[:n0] + f'''<div style="font-size:14px;font-weight:800;color:{pink}">Your Next Step</div><h2 style="font-size:34px;font-weight:800;margin-top:6px">{esc(spec.get('nextTitle', 'Keep Going'))}</h2>
<div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:18px">
<div style="flex:1 1 320px;min-width:0;border:1.5px solid #eeecf6;border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:8px"><div style="font-size:14px;font-weight:800;color:#4f46e5">{esc(nk)}</div><h3 style="font-size:22px">{esc(nt)}</h3><p style="font-size:15px;margin:0">{esc(nd)}</p><a href="{nh}" style="margin-top:auto;font-weight:800;color:#1e174d">{esc(nc)} →</a></div>
<div style="flex:1.4 1 460px;min-width:0;background:{pbg};border-radius:20px;padding:22px;display:flex;flex-wrap:wrap;gap:18px;align-items:center">
<div style="flex:1 1 300px;min-width:0"><div style="font-size:14px;font-weight:800;color:{pink}">Advisory Programme · {pname}</div><h3 style="font-size:24px;margin-top:4px">{esc(phead)}</h3><p style="font-size:15px;margin:8px 0 0;color:#1e174d">{esc(pdesc)}</p></div>
<div style="display:flex;flex-direction:column;gap:8px"><a href="{phref}" style="background:#1e174d;color:#fff;padding:13px 18px;border-radius:12px;font-weight:800;text-align:center">About {pname}</a><a href="https://lurnable.ai/ask?source=lurnable.app&amp;programme={pslug}" style="background:#fff;color:#1e174d;padding:12px 18px;border-radius:12px;font-weight:800;text-align:center">Book a Free Consultation</a></div>
</div>
</div>
''' + src[n1:]
    # related
    card = lambda bg, fg, t, s, h: f'<a href="{h}" style="background:{bg};border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:4px;min-height:86px"><span style="font:800 17px \'Bricolage Grotesque\',sans-serif;color:{fg}">{esc(t)}</span><span style="font-size:13px;color:{fg};opacity:.85">{esc(s)} →</span></a>'
    r0 = src.find('<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:16px">'); r1 = src.find('</div>\n</section>', r0)
    cards = ''.join(card(CARD_BG[i % 3], '#1e174d', t, s, h) for i, (t, s, h) in enumerate(spec['related'][:3]))
    cards += card('#1e174d', '#fff', 'Find Careers That Fit Me', 'Lurnable Atlas · Opening Soon', '/career-assessments')
    src = src[:r0] + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:16px">\n' + cards + '\n' + src[r1:]
    src = src.replace('All 32+ Free Tools →', 'All Free Tools →')
    # FAQ
    f0 = src.find('<div style="flex:2 1 520px;min-width:0;display:flex;flex-direction:column;gap:10px"><details'); f1 = src.find('</div></div>\n</section>', f0)
    q = lambda t, a, op: f'<details style="border:1.5px solid #eeecf6;border-radius:14px;padding:14px 16px"{" open" if op else ""}><summary style="font-weight:800;color:#1e174d">{esc(t)}</summary><p style="font-size:15px;margin:8px 0 0">{a}</p></details>'
    faq = spec['faq'] + [('Where Does the Data Come From?', esc(spec['sourceShort']) + ' <a href="/data-sources" style="font-weight:800;color:#4f46e5">See All Data Sources →</a>')]
    src = src[:f0] + '<div style="flex:2 1 520px;min-width:0;display:flex;flex-direction:column;gap:10px">' + ''.join(
        q(t, a if '<a ' in a else esc(a), i == 0) for i, (t, a) in enumerate(faq)) + '</div>' + src[f1 + len('</div>'):]
    src = src.replace('<title>Medicine Application Planner · Free Tools · Lurnable.app</title>', f'<title>{esc(spec["crumb"])} · Free Tools · Lurnable.app</title>')
    # final CTA
    src = src.replace('<h2 style="font-size:30px">Planning a Medicine Application?</h2>', f'<h2 style="font-size:30px">{esc(spec["cta"])}</h2>')
    # logic
    l0 = src.find('class Component extends DCLogic'); l1 = src.find('</script>', l0)
    logic = (LOGIC.replace('__INIT__', json.dumps(spec['init']))
             .replace('__CHECKED__', spec.get('checked', CHECKED))
             .replace('__FIELDS__', json.dumps(spec['fields']))
             .replace('__SOURCE__', json.dumps(spec['source']))
             .replace('__COMPUTE__', spec['compute']))
    src = src[:l0] + logic + src[l1:]
    assert 'Make Your Medicine' not in src.split('class Component')[0] or comp == 'Medicine', 'template text left'
    open(f'{ROOT}/designs/{comp}.dc.html', 'w').write(src)
    import atexit; atexit.register(lambda: subprocess.run(['python3', f'{ROOT}/scripts/seo-pages.py'], capture_output=True))
    r = subprocess.run(['python3', f'{ROOT}/scripts/dc2tsx.py', f'{ROOT}/designs/{comp}.dc.html', comp, f'{ROOT}/src/views', f'{ROOT}/scripts/links.json'], capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(r.stderr)
    if r.stdout.strip():
        print(comp, r.stdout.strip())
    d = f'{ROOT}/src/app/{spec["slug"]}'
    os.makedirs(d, exist_ok=True)
    t, desc = spec['meta']
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": t2, "acceptedAnswer": {"@type": "Answer", "text": re.sub('<[^>]+>', '', a2)}} for t2, a2 in spec['faq']]}
    open(f'{d}/page.tsx', 'w').write(f'''import type {{ Metadata }} from "next";
import View from "@/views/{comp}View";

export const metadata: Metadata = {{
  title: {{ absolute: {json.dumps(t)} }},
  description: {json.dumps(desc)},
  alternates: {{ canonical: "https://lurnable.app/{spec['slug']}" }},
}};

const faq = {json.dumps(faq_ld)};

export default function Page() {{
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{{{ __html: JSON.stringify(faq) }}}} />
      <View />
    </>
  );
}}
''')
    return comp
