"use client";
// "Your Lurnable Story" form (lurnable.app/alumni, 29 Dec 2026). No sign-in. Nothing looked up about
// the person is ever shown here: lurnable.ai matches the country on its own server after sending.
import { useState } from "react";

type Opt = [string, string];
const H = "#1e174d";
const MUTED = "#6b6690";

const card: React.CSSProperties = { maxWidth: "640px", margin: "0 auto", padding: "0 10px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "22px" };
const q: React.CSSProperties = { border: 0, padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px", minWidth: 0 };
const legend: React.CSSProperties = { fontSize: "16px", fontWeight: 800, color: H, padding: 0, marginBottom: "2px" };
const note: React.CSSProperties = { fontSize: "13px", color: MUTED, margin: 0 };
const input: React.CSSProperties = { border: "1.5px solid #e2dff2", borderRadius: "12px", padding: "12px 14px", font: "500 16px Figtree,sans-serif", color: H, background: "#fff", width: "100%", boxSizing: "border-box" };
const opt = (on: boolean): React.CSSProperties => ({
  display: "inline-flex", alignItems: "center", gap: "8px", border: `1.5px solid ${on ? H : "#e2dff2"}`, background: on ? H : "#fff", color: on ? "#fff" : H,
  borderRadius: "12px", padding: "11px 14px", font: "800 15px Figtree,sans-serif", cursor: "pointer", boxSizing: "border-box",
});

function Choice({ name, label, opts, value, set, stack, children }: { name: string; label: string; opts: Opt[]; value: string; set: (v: string) => void; stack?: boolean; children?: React.ReactNode }) {
  return (
    <fieldset style={q}>
      <legend style={legend}>{label}</legend>
      <div style={{ display: "flex", flexDirection: stack ? "column" : "row", flexWrap: "wrap", gap: "8px" }}>
        {opts.map(([v, l]) => (
          <label key={v} style={{ position: "relative", ...opt(value === v), ...(stack ? { width: "100%" } : {}) }}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => set(v)} required style={{ position: "absolute", opacity: 0, width: 1, height: 1, pointerEvents: "none" }} />
            {l}
          </label>
        ))}
      </div>
      {children}
    </fieldset>
  );
}

function Text({ label, value, set, type = "text", required, area, auto }: { label: string; value: string; set: (v: string) => void; type?: string; required?: boolean; area?: boolean; auto?: string }) {
  return (
    <label style={{ ...q, fontSize: "16px", fontWeight: 800, color: H }}>
      <span>{label}{required ? "" : <span style={{ fontWeight: 600, color: MUTED }}> (Optional)</span>}</span>
      {area ? (
        <textarea value={value} onChange={(e) => set(e.target.value)} rows={3} maxLength={2000} style={{ ...input, resize: "vertical" }} />
      ) : (
        <input type={type} value={value} onChange={(e) => set(e.target.value)} required={required} maxLength={type === "email" ? 254 : 120} autoComplete={auto} style={input} />
      )}
    </label>
  );
}

export function StoryForm({ test = false }: { test?: boolean }) {
  const [f, setF] = useState({ role: "", full_name: "", email: "", under_18: "", parent_name: "", parent_email: "", parent_consent: false, rating: "", recommend: "", helped: "", better: "", now_where: "", share: "", join_network: "", privacy_ack: false, website: "" });
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const set = (k: keyof typeof f) => (v: string | boolean) => setF((p) => ({ ...p, [k]: v }));
  const student = f.role === "current_student" || f.role === "past_student";
  const minor = student && f.under_18 === "yes";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const miss =
      !f.role ? "Choose Current Student, Past Student or Parent." :
      student && !f.under_18 ? "Tell us whether you're under 18." :
      minor && (!f.parent_name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.parent_email.trim()) || !f.parent_consent) ? "As you're under 18, add a parent's name and email, and their consent." :
      !f.full_name.trim() ? "Add your name." :
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim()) ? "Check your email address." :
      !f.rating ? "Tell us how Lurnable was for you." :
      !f.recommend ? "Tell us whether you'd recommend us." :
      !f.share ? "Choose whether we may share your words." :
      !f.join_network ? "Tell us whether you'd like to join the alumni network." :
      !f.privacy_ack ? "Please read the privacy note and tick the box." : "";
    if (miss) return setError(miss);
    setState("sending");
    const r = await fetch("/api/alumni-story", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...f, under_18: minor, parent_consent: minor && f.parent_consent, join_network: f.join_network === "yes", is_test: test }),
    }).catch(() => null);
    const j = r ? ((await r.json().catch(() => ({}))) as { ok?: boolean; error?: string }) : {};
    if (r && r.ok && j.ok) {
      setState("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setState("idle");
      setError(j.error || "We couldn't send that just now. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <div style={{ ...card, background: "#effcd2", borderRadius: "22px", padding: "28px" }} role="status">
        <h2 style={{ fontSize: "28px", fontWeight: 800, color: H, margin: 0 }}>Thank You for Your Story</h2>
        <p style={{ fontSize: "16px", color: H, margin: 0 }}>We Read Every One. Nothing Is Shared Unless You Said Yes, & Only After We&rsquo;ve Checked It.</p>
        <a href="/" style={{ alignSelf: "flex-start", background: H, color: "#fff", padding: "12px 18px", borderRadius: "12px", fontWeight: 800 }}>Back to Lurnable</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} style={card} noValidate>
      {test && <p style={{ ...note, background: "#fef6e1", color: "#8a5a00", borderRadius: "12px", padding: "10px 14px", fontWeight: 700 }}>Test Mode: This Response Is Marked as a Test.</p>}

      <Choice name="role" label="1. I Am A" opts={[["current_student", "Current Student"], ["past_student", "Past Student"], ["parent", "Parent"]]} value={f.role} set={set("role")} />

      {student && (
        <Choice name="under_18" label="Are You Under 18?" opts={[["no", "No"], ["yes", "Yes"]]} value={f.under_18} set={set("under_18")}>
          {minor && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#f7f6fc", borderRadius: "16px", padding: "16px", marginTop: "6px" }}>
              <p style={{ ...note, color: H, fontWeight: 700 }}>As You&rsquo;re Under 18, We Need a Parent&rsquo;s Details & Consent.</p>
              <Text label="Parent's Name" value={f.parent_name} set={set("parent_name")} required auto="off" />
              <Text label="Parent's Email" type="email" value={f.parent_email} set={set("parent_email")} required auto="off" />
              <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "15px", color: H }}>
                <input type="checkbox" checked={f.parent_consent} onChange={(e) => set("parent_consent")(e.target.checked)} required style={{ width: "20px", height: "20px", marginTop: "2px", flex: "none" }} />
                <span>My Parent Has Read This Page & Agrees to Me Sending It.</span>
              </label>
            </div>
          )}
        </Choice>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <Text label="2. Name" value={f.full_name} set={set("full_name")} required auto="name" />
        <Text label="3. Email" type="email" value={f.email} set={set("email")} required auto="email" />
        <p style={note}>Never Displayed Publicly</p>
      </div>

      <Choice name="rating" label="4. How Was Lurnable For You?" opts={[["not_for_me", "👎 Not For Me"], ["liked", "👍 I Liked It"], ["loved", "👍👍 I Loved It"]]} value={f.rating} set={set("rating")} />
      <Choice name="recommend" label="5. Would You Recommend Us?" opts={[["yes", "Yes"], ["not_sure", "Not Sure"], ["no", "No"]]} value={f.recommend} set={set("recommend")} />

      <Text label="6. What Helped You Most?" value={f.helped} set={set("helped")} area />
      <Text label="7. What Could We Do Better?" value={f.better} set={set("better")} area />
      <Text label="8. Where Are You Now?" value={f.now_where} set={set("now_where")} area />

      <Choice name="share" label="9. May We Share Your Words?" stack opts={[["anonymous", "Yes, Anonymously"], ["first_name", "Yes, With My First Name"], ["private", "No, Keep It Private"]]} value={f.share} set={set("share")}>
        <p style={note}>Shared anonymously, you appear as e.g. Ms M., India. With your first name, e.g. Meera, India.</p>
      </Choice>

      <Choice name="join_network" label="10. Join The Lurnable Alumni Network?" opts={[["yes", "Yes"], ["no", "No"]]} value={f.join_network} set={set("join_network")} />

      <div style={{ background: "#f7f6fc", borderRadius: "16px", padding: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ fontSize: "15px", fontWeight: 800, color: H }}>Your Privacy</div>
        <p style={{ ...note, color: "#4a4470" }}>
          We collect your answers, name & email (and a parent&rsquo;s, if you&rsquo;re under 18). We match your email to our records to find your title & country, so a shared quote can be credited correctly; we never show these on this form. Your email & surname are never published, and nothing is shared until we&rsquo;ve checked it. To see or delete what you sent, email <a href="mailto:info@lurnable.com" style={{ color: H, fontWeight: 700 }}>info@lurnable.com</a>.
        </p>
        <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "15px", color: H, fontWeight: 700 }}>
          <input type="checkbox" checked={f.privacy_ack} onChange={(e) => set("privacy_ack")(e.target.checked)} required style={{ width: "20px", height: "20px", marginTop: "2px", flex: "none" }} />
          <span>I&rsquo;ve Read This</span>
        </label>
      </div>

      <input type="text" name="website" value={f.website} onChange={(e) => set("website")(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />

      {error && <p role="alert" style={{ margin: 0, background: "#fdeceb", color: "#b42318", borderRadius: "12px", padding: "12px 14px", fontWeight: 700 }}>{error}</p>}
      <button type="submit" disabled={state === "sending"} style={{ background: "#c8f560", color: H, border: 0, borderRadius: "14px", padding: "16px 22px", font: "800 17px Figtree,sans-serif", cursor: "pointer" }}>
        {state === "sending" ? "Sending…" : "Send My Story"}
      </button>
    </form>
  );
}
