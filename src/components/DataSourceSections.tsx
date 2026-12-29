// Renders every source section of /data-sources from src/lib/dataSources.ts.
// Outbound links open in a new tab; OutboundTags adds the UTM tags site-wide.
import React from "react";
import { SOURCE_SECTIONS, DATA_SOURCES_CHECKED } from "@/lib/dataSources";

export function DataSourceToc() {
  return <>{SOURCE_SECTIONS.map((s) => <a key={s.id} href={"#" + s.id}>{s.title}</a>)}<a href="#s7">{"Data Licences & Credits"}</a></>;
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
      <h2 id="s7">{"Data Licences & Credits"}</h2>
      <p>{"Third-party data used across Lurnable, with the licence and credit each one requires."}</p>
      <h3>Data Collection</h3><p><b>UK:</b>{" Lurnable has modified information obtained through Open Government License (https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) that has not been approved, endorsed, or tested by the UK government."}</p><p><b>AUSTRALIA:</b>{" Lurnable has modified information obtained through the International Government License by the Australian Government Department of Education, Australia (\u00a9 Commonwealth of Australia) that has not been approved, endorsed, or tested."}</p><p><b>USA:</b>{" This website includes information from O*NET OnLine (https://www.onetonline.org/) by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA). Used under the CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) license. Lurnable has modified this information. USDOL/ETA has not approved, endorsed, or tested these modifications."}</p> <h3>US College Scorecard Dataset</h3><p>{"Our Course Explorer and Universities Explorer tools for US institutions use data from the College Scorecard, published by the U.S. Department of Education. Source: "}<a href="https://collegescorecard.ed.gov" target="_blank" rel="noopener noreferrer">collegescorecard.ed.gov</a>{". The data is made available under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence. Lurnable has processed, combined, and transformed the data; any errors or interpretations are our own. For the licence, see "}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">https://creativecommons.org/licenses/by/4.0/</a>.</p> <h3>{"NSF HERD Survey (Higher Education R&D)"}</h3><p>{"Our LIRA\u2122 Research scores for US institutions incorporate data from the Higher Education Research and Development (HERD) Survey, conducted by the National Center for Science and Engineering Statistics (NCSES), National Science Foundation. Source: "}<a href="https://ncses.nsf.gov/surveys/higher-education-research-development" target="_blank" rel="noopener noreferrer">ncses.nsf.gov</a>. This data is in the public domain as a U.S. government work under 17 U.S.C. §105.</p> <h3>University Spinout Survey Data</h3><p>{"Our entrepreneurship and spinout metrics for universities include data from publicly available spinout surveys and research. This data is used under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence. For the licence, see "}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">https://creativecommons.org/licenses/by/4.0/</a>. Lurnable has aggregated and processed this data; any errors or interpretations are our own.</p> <h3>{"BLS Occupational Employment & Wage Statistics"}</h3><p>{"US salary and wage projections use data from the Bureau of Labor Statistics Occupational Employment and Wage Statistics (OES) program. Source: "}<a href="https://www.bls.gov/oes/" target="_blank" rel="noopener noreferrer">www.bls.gov/oes</a>. This data is in the public domain as a U.S. government work.</p> <h3>UK DiscoverUni Dataset</h3><p>{"Our Course Explorer and Universities Explorer tools use data adapted from the UK Discover Uni dataset. Source: Higher Education Statistics Agency (HESA), "}<a href="https://www.hesa.ac.uk" target="_blank" rel="noopener noreferrer">www.hesa.ac.uk</a>{". The data is made available under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence. Lurnable has cleaned, combined, and transformed the data; any errors or interpretations are our own. For the licence, see "}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">https://creativecommons.org/licenses/by/4.0/</a>.</p> <h3>REF 2021 Research Excellence Framework</h3><p>{"Our LIRA\u2122 Research scores incorporate data from the Research Excellence Framework (REF) 2021, the UK's system for assessing research quality in higher education institutions. Source: "}<a href="https://www.ref.ac.uk" target="_blank" rel="noopener noreferrer">www.ref.ac.uk</a>. The data is made available under the Open Government Licence.</p> <h3>Wikipedia</h3><p>{"University descriptions and contextual information are adapted from Wikipedia, the free encyclopedia. Content is used under the Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0) licence. For the licence, see "}<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">https://creativecommons.org/licenses/by-sa/3.0/</a>.</p>
      <p>{"Last checked: " + DATA_SOURCES_CHECKED + ". We check each source monthly and update the page when a new cycle is published. Official pages take precedence where a dataset has changed, been withdrawn or uses a different definition."}</p>
    </>
  );
}
