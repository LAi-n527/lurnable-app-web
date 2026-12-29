"use client";
// Quick Check on /admission-calculator (29 Dec 2026): a working calculator at the top of the page.
// Published figures only, taken from the four admission calculators (src/lib/quickChances.ts).
import { useState } from "react";
import { QUICK } from "@/lib/quickChances";

const GRADES: [string, string][] = [
  ["al:9", "A*A*A*"], ["al:8", "A*A*A"], ["al:7", "A*AA"], ["al:6", "AAA"], ["al:5", "AAB"], ["al:4", "ABB"], ["al:3", "BBB or Lower"],
  ["ib:9", "IB 44–45"], ["ib:8", "IB 42–43"], ["ib:7", "IB 40–41"], ["ib:6", "IB 38–39"], ["ib:4", "IB Below 38"],
];
const BAND = {
  Above: { label: "Above the Typical Offer", bg: "#effcd2", fg: "#3d5a00" },
  Meets: { label: "Meets the Typical Offer", bg: "#fef6e1", fg: "#8a5a00" },
  Below: { label: "Below the Typical Offer", bg: "#fdeceb", fg: "#b42318" },
};
const field = { display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: 700, color: "#1e174d" } as const;
const select = { border: "1.5px solid #e2dff2", borderRadius: "12px", padding: "12px", font: "500 15px Figtree,sans-serif", background: "#fff", color: "#1e174d", width: "100%" } as const;

export function QuickChances() {
  const [uni, setUni] = useState(QUICK[0].key);
  const u = QUICK.find((x) => x.key === uni) || QUICK[0];
  const [course, setCourse] = useState(u.courses[0].n);
  const [grades, setGrades] = useState("al:7");
  const c = u.courses.find((x) => x.n === course) || u.courses[0];
  const diff = Number(grades.split(":")[1]) - c.p;
  const b = BAND[diff >= 1 ? "Above" : diff === 0 ? "Meets" : "Below"];
  const pick = (k: string) => { const next = QUICK.find((x) => x.key === k) || QUICK[0]; setUni(k); setCourse(next.courses[0].n); };

  return (
    <section id="quick-check" className="wrap" style={{ paddingTop: "36px", scrollMarginTop: "20px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        <div style={{ flex: "1 1 360px", minWidth: 0, border: "1.5px solid #eeecf6", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Quick Check</div>
            <h2 style={{ fontSize: "26px", fontWeight: 800, marginTop: "4px" }}>What Are My Chances?</h2>
          </div>
          <div style={field}>
            University
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {QUICK.map((x) => (
                <button key={x.key} type="button" onClick={() => pick(x.key)} aria-pressed={x.key === uni}
                  style={{ border: "1.5px solid " + (x.key === uni ? "#1e174d" : "#e2dff2"), background: x.key === uni ? "#1e174d" : "#fff", color: x.key === uni ? "#fff" : "#1e174d", borderRadius: "12px", padding: "10px 14px", font: "800 14px Figtree,sans-serif", cursor: "pointer" }}>
                  {x.name}
                </button>
              ))}
            </div>
          </div>
          <label style={field}>
            Course
            <select value={course} onChange={(e) => setCourse(e.target.value)} style={select}>
              {u.courses.map((x) => <option key={x.n} value={x.n}>{x.n}</option>)}
            </select>
          </label>
          <label style={field}>
            Predicted Grades
            <select value={grades} onChange={(e) => setGrades(e.target.value)} style={select}>
              {GRADES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
        </div>
        <div style={{ flex: "1.3 1 420px", minWidth: 0, background: "#f7f6fc", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#3d5a00" }}>Your Snapshot</div>
          <h2 style={{ fontSize: "26px", fontWeight: 800 }}>{u.name} · {c.n}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "10px" }}>
            <Stat value={c.rs} label={c.rl} note={c.rn} />
            <Stat value={c.o} label="Typical Offer" note="A Levels" />
            <Stat value={c.t || "None"} label="Admissions Test" note={c.t ? "Required" : "For This Course"} />
          </div>
          <div style={{ background: "#fff", borderRadius: "14px", padding: "16px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "14px", fontWeight: 800, color: "#1e174d" }}>Your Grades:</span>
            <span style={{ background: b.bg, color: b.fg, borderRadius: "99px", padding: "6px 12px", font: "800 13px Figtree,sans-serif" }}>{b.label}</span>
          </div>
          <p style={{ fontSize: "12px", margin: 0, color: "#6b6690" }}>Published Figures, Checked {u.checked}. Past Results, Not a Prediction for You.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <a href={u.href} style={{ background: "#1e174d", color: "#fff", padding: "11px 15px", borderRadius: "11px", fontWeight: 800, fontSize: "14px" }}>Full {u.name} Check: GCSEs & Tests →</a>
            <a href="#more-calculators" style={{ background: "#fff", color: "#1e174d", border: "1.5px solid #e2dff2", padding: "10px 14px", borderRadius: "11px", fontWeight: 800, fontSize: "14px" }}>Medicine, Ivy League, IIT & IIM ↓</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <div style={{ background: "#fff", borderRadius: "14px", padding: "14px" }}>
      <div style={{ font: "800 28px 'Bricolage Grotesque',sans-serif", color: "#1e174d" }}>{value}</div>
      <div style={{ fontSize: "13px", fontWeight: 700, color: "#1e174d" }}>{label}</div>
      <div style={{ fontSize: "12px", color: "#6b6690", marginTop: "2px" }}>{note}</div>
    </div>
  );
}
