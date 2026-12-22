"use client";
import { useState, type CSSProperties } from "react";

const SMALL = new Set(["a","an","the","of","to","in","on","at","for","or","and","but","by","as"]);
// Answer labels arrive in sentence case from lurnable.ai; Lurnable pages show labels in Title Case.
function titleCase(s: string): string {
  return s.split(" ").map((w, i) => (i > 0 && SMALL.has(w.toLowerCase()) ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");
}

type Question = { id: string; text: string; scale: { points: number; labels: string[] } };
type Card = {
  title: string; worlds: string[]; headline: string; line: string;
  fields: { name: string; world: string }[]; next: { title: string; line: string };
};

const BTN: CSSProperties = { border: "1.5px solid #e2dff2", background: "#fff", color: "#1e174d", borderRadius: 12, padding: "12px 14px", font: "700 15px Figtree,sans-serif", cursor: "pointer", textAlign: "left" };
const PRIMARY: CSSProperties = { background: "#c8f560", color: "#1e174d", border: 0, borderRadius: 12, padding: "13px 18px", font: "800 15px Figtree,sans-serif", cursor: "pointer" };

/** The free first step: "What Kind of Work Fits Me?" (questions and card come from lurnable.ai; nothing is stored). */
export function Taster({ style }: { style?: CSSProperties }) {
  const [country, setCountry] = useState("UK");
  const [qs, setQs] = useState<Question[] | null>(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [card, setCard] = useState<Card | null | undefined>(undefined);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [trap, setTrap] = useState("");

  async function start() {
    setState("loading");
    try {
      const r = await fetch(`/api/atlas/taster?country=${country}`);
      if (!r.ok) throw new Error();
      const d = await r.json();
      setQs(d.questions);
      setI(0); setAnswers({}); setCard(undefined); setState("idle");
    } catch { setState("error"); }
  }

  async function answer(q: Question, v: number) {
    const next = { ...answers, [q.id]: v };
    setAnswers(next);
    if (qs && i < qs.length - 1) { setI(i + 1); return; }
    setState("loading");
    try {
      const r = await fetch("/api/atlas/taster", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: next, country, website: trap }) });
      if (!r.ok) throw new Error();
      const d = await r.json();
      setCard(d.card ?? null); setState("idle");
    } catch { setState("error"); }
  }

  const panel: CSSProperties = { background: "#fff", borderRadius: 18, padding: 24, display: "flex", flexDirection: "column", gap: 14, color: "#1e174d", ...style };

  if (state === "error") return (
    <div style={panel}><p style={{ margin: 0, fontWeight: 700 }}>Sorry, the Free Step Isn&rsquo;t Available Right Now. Please Try Again Soon, or Join the Waitlist Below.</p>
      <button type="button" style={PRIMARY} onClick={() => setState("idle")}>Try Again</button></div>
  );

  if (card) return (
    <div style={panel} aria-live="polite">
      <div style={{ fontSize: 13, fontWeight: 800, color: "#4f46e5" }}>{card.title}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{card.worlds.map((w) => <span key={w} style={{ background: "#effcd2", borderRadius: 99, padding: "6px 12px", fontWeight: 800, fontSize: 14 }}>{w}</span>)}</div>
      <div style={{ font: "800 22px 'Bricolage Grotesque',sans-serif" }}>{card.headline}</div>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>{card.line}</p>
      <div style={{ display: "grid", gap: 8 }}>{card.fields.map((f) => <div key={f.name} style={{ background: "#f4f2fb", borderRadius: 12, padding: "10px 12px", fontWeight: 700, fontSize: 15 }}>{f.name}<span style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#6b6690" }}>{f.world}</span></div>)}</div>
      <div style={{ borderTop: "1px solid #eeecf6", paddingTop: 12 }}><div style={{ fontWeight: 800 }}>{card.next.title}</div><p style={{ margin: "4px 0 10px", fontSize: 14 }}>{card.next.line}</p>
        <a href="#waitlist" style={{ ...PRIMARY, display: "inline-block" }}>Join the Waitlist</a></div>
    </div>
  );

  if (card === null) return (
    <div style={panel}><p style={{ margin: 0, fontWeight: 700 }}>We Couldn&rsquo;t See a Clear Pattern Yet. Try Again, Being as Honest as You Can About Likes &amp; Dislikes.</p>
      <button type="button" style={PRIMARY} onClick={start}>Start Again</button></div>
  );

  if (!qs) return (
    <div style={panel}>
      <label style={{ display: "flex", flexDirection: "column", gap: 6, fontWeight: 700, fontSize: 14 }}>Where Is Your Child Studying?
        <select value={country} onChange={(e) => setCountry(e.target.value)} style={{ border: "1.5px solid #e2dff2", borderRadius: 12, padding: 12, font: "500 15px Figtree,sans-serif" }}>
          <option value="UK">UK</option><option value="India">India</option><option value="UAE">UAE</option>
        </select>
      </label>
      <input aria-hidden="true" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} style={{ position: "absolute", left: -9999, width: 1, height: 1 }} />
      <button type="button" style={PRIMARY} onClick={start} disabled={state === "loading"}>{state === "loading" ? "Loading…" : "Start the Free Step"}</button>
    </div>
  );

  const q = qs[i];
  return (
    <div style={panel}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 800, color: "#6b6690" }}><span>Question {i + 1} of {qs.length}</span>{i > 0 && <button type="button" onClick={() => setI(i - 1)} style={{ background: "none", border: 0, font: "800 13px Figtree,sans-serif", color: "#4f46e5", cursor: "pointer" }}>Back</button>}</div>
      <div style={{ height: 6, borderRadius: 9, background: "#eeecf6" }}><div style={{ width: `${((i + 1) / qs.length) * 100}%`, height: 6, borderRadius: 9, background: "#c8f560" }} /></div>
      <div style={{ font: "800 21px 'Bricolage Grotesque',sans-serif" }}>{q.text}</div>
      <div style={{ display: "grid", gap: 8 }}>
        {Array.from({ length: q.scale.points }, (_, k) => k + 1).map((v) => (
          <button key={v} type="button" style={{ ...BTN, ...(answers[q.id] === v ? { borderColor: "#1e174d", background: "#f4f2fb" } : {}) }} onClick={() => answer(q, v)} disabled={state === "loading"}>
            {titleCase(q.scale.labels[v - 1] ?? String(v))}
          </button>
        ))}
      </div>
    </div>
  );
}
