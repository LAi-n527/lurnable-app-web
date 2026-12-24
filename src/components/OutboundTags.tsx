"use client";
// Tags any link that leaves lurnable.app at the moment it's used (click, middle-click, keyboard),
// so every page, tool and Atri answer is covered without editing each link. Outbound links also open
// in a new tab. See src/lib/outbound.ts for what is and isn't tagged.
import { useEffect } from "react";
import { isOutbound, outbound } from "@/lib/outbound";

export function OutboundTags() {
  useEffect(() => {
    const tag = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      let u: URL;
      try { u = new URL(a.href); } catch { return; }
      if (!isOutbound(u, location.host)) return;
      const next = outbound(a.href, location.host);
      if (next !== a.href) a.href = next;
      if (!a.target) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    };
    for (const ev of ["mousedown", "auxclick", "keydown", "touchstart"]) document.addEventListener(ev, tag, true);
    return () => { for (const ev of ["mousedown", "auxclick", "keydown", "touchstart"]) document.removeEventListener(ev, tag, true); };
  }, []);
  return null;
}
