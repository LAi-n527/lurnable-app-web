"use client";
// Phones: the header shows the logo, Sign In and a Menu button; Menu opens the main links and the
// consultation button. Every page's header is generated from its design board, so this adds the
// button to whichever header is on the page rather than editing each one.
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const LINES = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
const CROSS = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

export function MobileMenu() {
  const path = usePathname();
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>('header nav[aria-label="Main"]');
    const bar = nav?.parentElement;
    if (!nav || !bar) return;
    nav.id ||= "main-nav";
    bar.classList.add("mm-bar");
    let btn = bar.querySelector<HTMLButtonElement>(".mm-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mm-btn";
      bar.appendChild(btn);
    }
    const b = btn;
    const set = (open: boolean) => {
      bar.classList.toggle("mm-open", open);
      b.setAttribute("aria-expanded", String(open));
      b.setAttribute("aria-controls", nav.id);
      b.innerHTML = (open ? CROSS : LINES) + "<span>Menu</span>";
    };
    set(false);
    const toggle = () => set(!bar.classList.contains("mm-open"));
    const onNav = (e: Event) => { if ((e.target as Element).closest("a")) set(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && bar.classList.contains("mm-open")) { set(false); b.focus(); } };
    b.addEventListener("click", toggle);
    nav.addEventListener("click", onNav);
    document.addEventListener("keydown", onKey);
    return () => { b.removeEventListener("click", toggle); nav.removeEventListener("click", onNav); document.removeEventListener("keydown", onKey); };
  }, [path]);
  return null;
}
