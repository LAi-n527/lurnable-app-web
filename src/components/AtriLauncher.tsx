"use client";
// Makes the Atri mascot on the home page do something: a small card with three ways to get help.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { openAtriChat } from "@/components/AtriChat";

const LINKS = [
  { label: "Ask Atri a Question", note: "Our AI Coach, Any Time", href: "#atri", primary: true, chat: true },
  { label: "Message Us on WhatsApp", note: "+44 7830 850845", href: "https://wa.me/447830850845", external: true },
  { label: "Book a Free Consultation", note: "Talk It Through With Our Team", href: "https://lurnable.ai/ask?source=lurnable.app&audience=parent", external: true },
];

export function AtriLauncher({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [open]);

  return (
    <div ref={box} style={{ position: "relative" }}>
      <button
        type="button"
        aria-expanded={open}
        aria-label="Ask Atri"
        onClick={() => setOpen((v) => !v)}
        style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10, marginTop: 10, width: "100%" }}
      >
        {children}
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="How Can We Help?"
          style={{ position: "absolute", right: 0, top: "100%", marginTop: 8, zIndex: 40, width: "min(320px, 88vw)", background: "#fff", borderRadius: 18, boxShadow: "0 14px 40px rgba(30,23,77,.25)", padding: 16, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 8, fontFamily: "Figtree,system-ui,sans-serif" }}
        >
          <div style={{ font: "800 18px 'Bricolage Grotesque',system-ui,sans-serif", color: "#1e174d" }}>How Can We Help?</div>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={"chat" in l && l.chat ? (e) => { e.preventDefault(); setOpen(false); openAtriChat(); } : undefined}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              style={{ display: "flex", flexDirection: "column", gap: 2, borderRadius: 12, padding: "11px 14px", textDecoration: "none", background: l.primary ? "#1e174d" : "#f7f6fc", color: l.primary ? "#fff" : "#1e174d" }}
            >
              <b style={{ fontSize: 15 }}>{l.label}</b>
              <span style={{ fontSize: 12, opacity: 0.8 }}>{l.note}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
