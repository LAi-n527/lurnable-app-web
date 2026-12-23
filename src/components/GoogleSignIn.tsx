"use client";
// The sign-in button for lurnable.app's /auth page. Google sign-in itself still runs on the old
// Replit app (/api/auth/google, passed through unchanged), so its return address and sessions stay
// exactly as they are. This page only restyles the door.
import { useEffect, useState } from "react";

// Where a signed-in visitor goes when the address names no safe page. Today that is the old dashboard;
// at launch this becomes "/api/handoff/family" (the new family dashboard), on Nithya's go-ahead.
const DEFAULT_AFTER = "/decide-dashboard";

// Only same-site paths, never back to /auth (that would loop) and never another site.
function safeTarget(raw: string | null): string | null {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/auth")) return null;
  return raw;
}

export function GoogleSignIn() {
  const [state, setState] = useState<"checking" | "ready" | "going">("checking");
  const [href, setHref] = useState("/api/auth/google");

  useEffect(() => {
    const asked = safeTarget(new URLSearchParams(window.location.search).get("redirect"));
    setHref(asked ? `/api/auth/google?redirect=${encodeURIComponent(asked)}` : "/api/auth/google");
    // Google can bring a visitor back here after the session already exists: send them on.
    fetch("/api/auth/user", { credentials: "include", cache: "no-store" })
      .then(async (r) => {
        const user = r.ok ? await r.json().catch(() => null) : null;
        if (user && (user.id || user.email)) {
          setState("going");
          window.location.replace(asked ?? DEFAULT_AFTER);
        } else setState("ready");
      })
      .catch(() => setState("ready"));
  }, []);

  const busy = state !== "ready";
  return (
    <a
      href={href}
      aria-busy={busy}
      onClick={() => setState("going")}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 12, minHeight: 56,
        border: "1.5px solid #d9d6ea", borderRadius: 14, background: "#fff", color: "#1e174d",
        fontWeight: 800, fontSize: 17, textDecoration: "none", opacity: busy ? 0.7 : 1,
      }}
    >
      <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
      </svg>
      {state === "checking" ? "Checking…" : state === "going" ? "Opening…" : "Continue with Google"}
    </a>
  );
}
