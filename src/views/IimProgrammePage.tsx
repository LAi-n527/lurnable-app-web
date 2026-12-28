// IIM undergraduate programme pages (28 Dec 2026): replace the old app's /iim-observatory/<programme> pages.
// Data: src/lib/iim.ts (approved IIM Observatory data). The old tool pages (admissions-radar, route-finder,
// undergraduate-admissions-2027) are not rebuilt here and still fall through to the old app.
import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { IIM_PROGS, IIM_CHECKED } from "@/lib/iim";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";
import { tc } from "@/views/CollegeProfileView";

const t = (s: string) => tc(s.replace(/\.$/, ""));

export function iimPage(slug: string) {
  const p = IIM_PROGS.find((x) => x.slug === slug)!;
  const path = "/iim-observatory/" + p.slug;
  const metadata: Metadata = withSeo({
    title: { absolute: p.inst + " " + p.prog + ": 2027 Admission Guide · Lurnable" },
    description: p.inst + " " + p.prog + " (" + p.years + "): entrance route " + p.entry + ". " + p.status + ". Eligibility & selection, checked against " + p.inst + "'s official pages.",
    alternates: { canonical: "https://lurnable.app" + path },
  });
  const same = IIM_PROGS.filter((x) => x.inst === p.inst && x.slug !== p.slug);
  const more = [...same, ...IIM_PROGS.filter((x) => x.inst !== p.inst)].slice(0, 6);
  function Page() {
    return (
      <>
        <Frame crumbs={[["IIM Observatory", "/iim-observatory"], [p.inst, ""]]} kicker="IIM Undergraduate · 2027 Entry" title={p.prog} sub={p.inst}
          lead={"How to Get In: the Entrance Route, Who Is Eligible & How Selection Works."}
          glance={[["Length", t(p.years)], ["Entrance Route", t(p.entry)], ["2027 Status", t(p.status.split(";")[0])]]}
          ctas={[["Which IIMs Could I Reach?", "/iim-predictor"], ["All IIM Programmes", "/iim-observatory"]]}
          band={{ t: "Planning for an IIM?", d: "UEP Helps Students Plan Tests, Applications & Interviews With an Advisor.", prog: "uep" }}>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px" }}>
              <div style={{ background: "#eef0ff", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Who Is Eligible</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{t(p.elig)}</p>{p.cut && <p style={{ fontSize: "14px", margin: "8px 0 0", fontWeight: 700 }}>{"More Conditions Apply: Check the Official Policy."}</p>}</div>
              <div style={{ background: "#effcd2", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#3d5a00" }}>How Selection Works</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{t(p.select)}</p></div>
              <div style={{ background: "#fef6e1", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#8a5a00" }}>2027 Admissions</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{t(p.status)}</p><a href={p.site} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "10px", fontWeight: 800, color: "#4f46e5" }}>{"Visit " + p.inst + " →"}</a></div>
            </div>
          </section>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Keep Comparing</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{same.length ? "More From " + p.inst + " & Other IIMs" : "Other IIM Programmes"}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "12px", marginTop: "16px" }}>
              {more.map((x, i) => <a key={x.slug} href={"/iim-observatory/" + x.slug} style={{ background: TINT[i % TINT.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{x.prog}</span><span style={{ fontSize: "14px" }}>{x.inst + " · " + t(x.years)}</span></a>)}
            </div>
          </section>
          <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Source: " + p.inst + "'s Official Undergraduate Admission Pages, Compiled by Lurnable. Checked " + IIM_CHECKED + ". Rules Change Each Cycle: Always Confirm With the Institute."}</p></section>
        </Frame>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["IIM Observatory", "https://lurnable.app/iim-observatory"], [p.inst + " " + p.prog, "https://lurnable.app" + path]])) }} />
      </>
    );
  }
  return { metadata, Page };
}
