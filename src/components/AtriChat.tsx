"use client";
// Public Atri chat on every lurnable.app page (Nithya, 23 Dec 2026): answers questions about Lurnable's
// assessments, programmes, platforms and free tools, and points to the free consultation or Atlas.
// Personal advice stays inside the signed-in family dashboard. The replies come from the old app's
// /api/lurnai/chat (passed through unchanged), which already limits visitors who aren't signed in.
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const HELLO: Msg = {
  role: "assistant",
  content: "Hi, I'm Atri. Ask Me About Lurnable Atlas, Our Advisory Programmes or Our Free Tools, and I'll Point You to the Right Next Step.",
};
const STARTERS = ["What Is Lurnable Atlas?", "Which Programme Fits My Child?", "Which Free Tools Should We Start With?"];

// Opens the chat from anywhere on the page, e.g. an "Ask Atri" button.
export const openAtriChat = () => window.dispatchEvent(new Event("atri:open"));

function readCookie(name: string) {
  return document.cookie.split("; ").find((c) => c.startsWith(name + "="))?.split("=")[1] ?? "";
}

// Turns [text](url) into links and leaves everything else as plain text (no HTML from the reply).
function Rich({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]{1,120})\]\(((?:https:\/\/|\/)[^\s)]{0,300})\)/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2];
    const outside = href.startsWith("https://") && !href.startsWith("https://lurnable.app");
    parts.push(
      <a key={i++} href={href} style={{ color: "#4f46e5", fontWeight: 700 }} {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {m[1]}
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function AtriChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([HELLO]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [conversationId, setConversationId] = useState<string | undefined>();
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    // Every "Ask Atri" link on the site opens this chat instead of the About Atri page ("Meet Atri" still goes there).
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute("href") || "";
      if ((href === "/atri" || href === "/atri-ai" || href === "#ask-atri") && /ask atri/i.test(a.textContent || "")) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("atri:open", show);
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("atri:open", show); document.removeEventListener("click", onClick); };
  }, []);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, open]);

  async function send(q: string) {
    const question = q.trim().slice(0, 1000);
    if (!question || busy) return;
    const next = [...msgs, { role: "user" as const, content: question }];
    setMsgs(next);
    setText("");
    setBusy(true);
    try {
      const body = JSON.stringify({
        messages: next.filter((m) => m !== HELLO).slice(-8),
        conversationId,
        page: window.location.pathname,
        pageContext: "public-website",
      });
      const ask = async (fresh: boolean) => {
        if (fresh || !readCookie("csrf_token")) await fetch("/api/csrf-token", { credentials: "include", cache: "no-store" });
        return fetch("/api/lurnai/chat", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json", "x-csrf-token": readCookie("csrf_token") },
          body,
        });
      };
      // One quiet retry with a fresh security token if the first try fails for any reason but the daily limit.
      let r = await ask(false).catch(() => null);
      if (!r || (!r.ok && r.status !== 429)) r = await ask(true);
      const data = await r.json().catch(() => ({}));
      if (data.conversationId) setConversationId(data.conversationId);
      const reply =
        r.status === 429
          ? "You've Reached Today's Limit for Questions Here. [Sign In Free](/auth) to Keep Talking, or [Book a Free Consultation](https://lurnable.ai/ask?source=lurnable.app&audience=parent)."
          : r.ok && typeof data.response === "string"
            ? data.response
            : "Sorry, I Couldn't Answer Just Now. You Can [Book a Free Consultation](https://lurnable.ai/ask?source=lurnable.app&audience=parent) or [Message Us on WhatsApp](https://wa.me/447830850845).";
      setMsgs((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "Sorry, I Couldn't Connect. Please Try Again in a Moment." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ask Atri"
          style={{
            position: "fixed", right: 24, bottom: 86, zIndex: 60, display: "flex", alignItems: "center", gap: 8,
            background: "#1e174d", color: "#fff", border: 0, borderRadius: 99, padding: "6px 16px 6px 6px",
            font: "800 15px Figtree,sans-serif", cursor: "pointer", boxShadow: "0 8px 20px rgba(30,23,77,.25)",
          }}
        >
          <span style={{ width: 38, height: 38, borderRadius: "50%", background: "#c8f560", overflow: "hidden", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <img src="/brand/atri.webp" alt="" width={34} height={45} style={{ width: 34, height: "auto", marginBottom: -8 }} />
          </span>
          Ask Atri
        </button>
      )}
      {open && (
        <section
          role="dialog"
          aria-label="Chat With Atri"
          style={{
            position: "fixed", right: 16, bottom: 16, zIndex: 1000, width: "min(380px, calc(100vw - 32px))",
            height: "min(560px, calc(100vh - 32px))", background: "#fff", borderRadius: 20, display: "flex",
            flexDirection: "column", overflow: "hidden", boxShadow: "0 16px 40px rgba(30,23,77,.28)",
            fontFamily: "Figtree,system-ui,sans-serif", color: "#1e174d",
          }}
        >
          <header style={{ background: "#1e174d", color: "#fff", padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
            <img src="/brand/atri.webp" alt="" width={30} height={40} style={{ width: 30, height: "auto" }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800 }}>Atri</div>
              <div style={{ fontSize: 12, color: "#c9c3ec" }}>Lurnable&rsquo;s Guide · Answers About Our Services</div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close Chat" style={{ background: "none", border: 0, color: "#fff", fontSize: 22, cursor: "pointer" }}>×</button>
          </header>
          <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 10 }} aria-live="polite">
            {msgs.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.role === "user" ? "flex-end" : "flex-start", maxWidth: "88%", whiteSpace: "pre-wrap",
                  background: m.role === "user" ? "#eef0ff" : "#f7f6fc", borderRadius: 14, padding: "10px 12px", fontSize: 14, lineHeight: 1.5,
                }}
              >
                <Rich text={m.content} />
              </div>
            ))}
            {msgs.length === 1 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {STARTERS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)} style={{ textAlign: "left", background: "#fff", border: "1.5px solid #eeecf6", borderRadius: 12, padding: "9px 12px", font: "700 14px Figtree,sans-serif", color: "#1e174d", cursor: "pointer" }}>
                    {s}
                  </button>
                ))}
              </div>
            )}
            {busy && <div style={{ fontSize: 13, color: "#6b6690" }}>Atri Is Typing…</div>}
            <div ref={end} />
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); send(text); }}
            style={{ borderTop: "1px solid #eeecf6", padding: 10, display: "flex", gap: 8 }}
          >
            <label htmlFor="atri-q" style={{ position: "absolute", left: -9999 }}>Your Question</label>
            <input id="atri-q" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask About Lurnable…" maxLength={1000}
              style={{ flex: 1, minWidth: 0, border: "1.5px solid #eeecf6", borderRadius: 12, padding: "10px 12px", font: "15px Figtree,sans-serif" }} />
            <button type="submit" disabled={busy || !text.trim()} style={{ background: "#1e174d", color: "#fff", border: 0, borderRadius: 12, padding: "0 14px", font: "800 14px Figtree,sans-serif", cursor: "pointer", opacity: busy || !text.trim() ? 0.6 : 1 }}>Send</button>
          </form>
          <div style={{ fontSize: 12, color: "#6b6690", padding: "0 12px 10px" }}>
            Want Personal Guidance? <a href="/auth" style={{ color: "#4f46e5", fontWeight: 700 }}>Sign In Free</a> for Atri With Your Shortlist &amp; Atlas.
          </div>
        </section>
      )}
    </>
  );
}
