// One short line in place of on-page source lists: the date we last checked the figures
// and a single link to the matching section of /data-sources, where every source is listed.
import type { CSSProperties } from "react";

export function SourcesLink({ checked, to = "s2", style }: { checked?: string; to?: string; style?: CSSProperties }) {
  return (
    <p style={{ fontSize: "13px", margin: 0, color: "#6b6690", ...style }}>
      {checked ? "Checked " + checked + " · " : ""}
      <a href={"/data-sources#" + to} style={{ fontWeight: 800, color: "#4f46e5" }}>Sources &amp; Method →</a>
    </p>
  );
}
