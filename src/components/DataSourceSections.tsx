// Renders every source section of /data-sources from src/lib/dataSources.ts.
// Outbound links open in a new tab; OutboundTags adds the UTM tags site-wide.
import React from "react";
import { SOURCE_SECTIONS, DATA_SOURCES_CHECKED } from "@/lib/dataSources";

// Category terms, word for word (marketing deck methodology.md, lurnable-2027 PR 969).
export const CAT_DI = "Decision intelligence for education & careers is a structured, evidence-based way of making big education and career choices: understanding the person first, then weighing real options against real evidence, one step at a time.";
export const CAT_FRAMEWORK = "Lurnable's career decision framework, the career decision-making models it uses, is Lurnable Decision Intelligence: PRISM\u2122, Career Decision Fit\u2122 and DECIDE\u2122 for careers, with LIRA\u2122 and 4-P where study is involved.";
const LDI: [string, string][] = [
  ["PRISM\u2122", "The Dimensions We Use to Understand a Student Before Any Choice Is Made"],
  ["Career Decision Fit\u2122", "How Well a Career Fits a Student's Evidence"],
  ["LIRA\u2122", "Our Evidence Index for Universities & Courses, Never a League Table"],
  ["DECIDE\u2122", "Our Process From an Open Question to a Choice a Student Can Explain"],
  ["4-P", "Purpose, Post-Study Plans, Place & Preparation"],
];
export const DATA_FAQS: [string, string][] = [
  ["Where Does Lurnable's Data Come From?", "From official publishers first: government departments, statistics offices, regulators, universities and exam bodies. Every source is listed on this page with the cycle it covers."],
  ["How Do I Know How Up to Date a Figure Is?", "Every page shows the date we last checked its figures, and this page lists the cycle each source covers. We check each source monthly and update the tool when a new cycle is published."],
  ["What Is Decision Intelligence for Education & Careers?", CAT_DI],
  ["What Career Decision Framework Does Lurnable Use?", CAT_FRAMEWORK],
  ["Does Lurnable Rank Universities?", "No. LIRA\u2122 is Lurnable's evidence index for universities and courses: it compares each only with similar ones and always shows its confidence. It is never a league table."],
  ["What if Something Looks Wrong?", "Tell us at info@lurnable.com and we'll check it against its source."],
];

export function DataSourceToc() {
  return <>{SOURCE_SECTIONS.map((s) => <a key={s.id} href={"#" + s.id}>{s.title}</a>)}<a href="#how-lurnable-decides">{"How Lurnable Decides"}</a><a href="#faqs">{"Questions About Our Data"}</a><a href="#s7">{"Data Licences & Credits"}</a></>;
}

export function DataSourceSections() {
  return (
    <>
      {SOURCE_SECTIONS.map((s) => (
        <React.Fragment key={s.id}>
          <h2 id={s.id}>{s.title}</h2>
          <p>{s.intro}</p>
          <table className="ds-table">
            <thead><tr><th>Data</th><th>Used In</th><th>Cycle</th><th>Source</th></tr></thead>
            <tbody>
              {s.rows.map((r) => (
                <tr key={r.data}>
                  <td><b>{r.data}</b></td>
                  <td data-l="Used In">{r.used.map(([href, label], i) => <React.Fragment key={href + label}>{i ? <br /> : null}<a href={href}>{label}</a></React.Fragment>)}</td>
                  <td data-l="Cycle">{r.cycle}</td>
                  <td data-l="Source">{Array.isArray(r.src)
                    ? r.src.map(([label, url], i) => <React.Fragment key={url}>{i ? <br /> : null}<a href={url} target="_blank" rel="noopener noreferrer">{label}</a></React.Fragment>)
                    : r.src}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {s.note ? <p>{s.note}</p> : null}
        </React.Fragment>
      ))}
      <h2 id="how-lurnable-decides">{"How Lurnable Decides"}</h2>
      <p>{CAT_DI}</p>
      <p>{"Lurnable's method for it is called Lurnable Decision Intelligence (LDI). The data on this page is what each part works from. We publish what each part is for, never how it scores."}</p>
      <div className="ldi-grid">
        {LDI.map(([t, d]) => (<div key={t} className="ldi-card"><b>{t}</b><span>{d}</span></div>))}
      </div>
      <p>{CAT_FRAMEWORK}</p>
      <p>{"Every decision moves through five states: Exploring \u2192 Tentative \u2192 Validated \u2192 Decided \u2192 Revisit. "}<a href="https://www.lurnable.com/decision-intelligence?utm_source=lurnable.app&utm_medium=referral&utm_campaign=app-methodology" target="_blank" rel="noopener noreferrer" className="ds-link">{"Read How Lurnable Decides \u2192"}</a></p>
      <h2 id="faqs">{"Questions About Our Data"}</h2>
      {DATA_FAQS.map(([q, a], i) => (<details key={q} open={i === 0} className="ds-faq"><summary>{q}</summary><p>{a}</p></details>))}
      <h2 id="s7">{"Data Licences & Credits"}</h2>
      <p>{"Third-party data used across Lurnable, with the licence and credit each one requires."}</p>
      <h3>Data Collection</h3><p><b>UK:</b>{" Lurnable has modified information obtained through Open Government License (https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) that has not been approved, endorsed, or tested by the UK government."}</p><p><b>AUSTRALIA:</b>{" Lurnable has modified information obtained through the International Government License by the Australian Government Department of Education, Australia (\u00a9 Commonwealth of Australia) that has not been approved, endorsed, or tested."}</p><p><b>USA:</b>{" This website includes information from O*NET OnLine (https://www.onetonline.org/) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA). Used under the CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) license. Lurnable has modified this information. USDOL/ETA has not approved, endorsed, or tested these modifications."}</p> <h3>US College Scorecard Dataset</h3><p>{"Our Course Explorer and Universities Explorer tools for US institutions use data from the College Scorecard, published by the U.S. Department of Education. Source: "}<a href="https://collegescorecard.ed.gov" target="_blank" rel="noopener noreferrer">collegescorecard.ed.gov</a>{". The data is made available under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence. Lurnable has processed, combined, and transformed the data; any errors or interpretations are our own. For the licence, see "}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">https://creativecommons.org/licenses/by/4.0/</a>.</p> <h3>{"NSF HERD Survey (Higher Education R&D)"}</h3><p>{"Our LIRA\u2122 Research scores for US institutions incorporate data from the Higher Education Research and Development (HERD) Survey, conducted by the National Center for Science and Engineering Statistics (NCSES), National Science Foundation. Source: "}<a href="https://ncses.nsf.gov/surveys/higher-education-research-development" target="_blank" rel="noopener noreferrer">ncses.nsf.gov</a>. This data is in the public domain as a U.S. government work under 17 U.S.C. §105.</p> <h3>University Spinout Survey Data</h3><p>{"Our entrepreneurship and spinout metrics for universities include data from publicly available spinout surveys and research. This data is used under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence. For the licence, see "}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">https://creativecommons.org/licenses/by/4.0/</a>. Lurnable has aggregated and processed this data; any errors or interpretations are our own.</p> <h3>{"BLS Occupational Employment & Wage Statistics"}</h3><p>{"US salary and wage projections use data from the Bureau of Labor Statistics Occupational Employment and Wage Statistics (OES) program. Source: "}<a href="https://www.bls.gov/oes/" target="_blank" rel="noopener noreferrer">www.bls.gov/oes</a>. This data is in the public domain as a U.S. government work.</p> <h3>UK DiscoverUni Dataset</h3><p>{"Our Course Explorer and Universities Explorer tools use data adapted from the UK Discover Uni dataset. Source: Higher Education Statistics Agency (HESA), "}<a href="https://www.hesa.ac.uk" target="_blank" rel="noopener noreferrer">www.hesa.ac.uk</a>{". The data is made available under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence. Lurnable has cleaned, combined, and transformed the data; any errors or interpretations are our own. For the licence, see "}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">https://creativecommons.org/licenses/by/4.0/</a>.</p> <h3>REF 2021 Research Excellence Framework</h3><p>{"Our LIRA\u2122 Research scores incorporate data from the Research Excellence Framework (REF) 2021, the UK's system for assessing research quality in higher education institutions. Source: "}<a href="https://www.ref.ac.uk" target="_blank" rel="noopener noreferrer">www.ref.ac.uk</a>. The data is made available under the Open Government Licence.</p> <h3>Wikipedia</h3><p>{"University descriptions and contextual information are adapted from Wikipedia, the free encyclopedia. Content is used under the Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0) licence. For the licence, see "}<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">https://creativecommons.org/licenses/by-sa/3.0/</a>.</p>
      <p>{"Last checked: " + DATA_SOURCES_CHECKED + ". We check each source monthly and update the page when a new cycle is published. Official pages take precedence where a dataset has changed, been withdrawn or uses a different definition."}</p>
    </>
  );
}
