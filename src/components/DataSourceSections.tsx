// Renders every source section of /data-sources from src/lib/dataSources.ts.
// Outbound links open in a new tab; OutboundTags adds the UTM tags site-wide.
import React from "react";
import { SOURCE_SECTIONS, DATA_SOURCES_CHECKED } from "@/lib/dataSources";

export function DataSourceToc() {
  return <>{SOURCE_SECTIONS.map((s) => <a key={s.id} href={"#" + s.id}>{s.title}</a>)}</>;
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
      <p>{"Last checked: " + DATA_SOURCES_CHECKED + ". We check each source monthly and update the page when a new cycle is published. Official pages take precedence where a dataset has changed, been withdrawn or uses a different definition."}</p>
    </>
  );
}
