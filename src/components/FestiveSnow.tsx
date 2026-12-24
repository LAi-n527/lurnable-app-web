"use client";
// The snow over the navy header & hero, and the button that stops it. See Festive.tsx for the dates.
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const NAVY = "rgb(30, 23, 77)";
const KEY = "lurnable-festive-still";
const root = () => document.documentElement;
const noop = () => () => {};

/** The navy block at the top of the page: the header, plus a navy hero straight after it. */
function navyArea(): { top: number; height: number } | null {
  const header = [...document.querySelectorAll("header")].find((h) => h.offsetWidth > window.innerWidth * 0.8 && getComputedStyle(h).backgroundColor === NAVY);
  if (!header) return null;
  const r = header.getBoundingClientRect();
  const top = r.top + window.scrollY;
  let bottom = r.bottom + window.scrollY;
  for (const s of document.querySelectorAll("main > section, main > div > section, header + section")) {
    const b = s.getBoundingClientRect();
    if (Math.abs(b.top + window.scrollY - bottom) < 3 && getComputedStyle(s).backgroundColor === NAVY) bottom = b.bottom + window.scrollY;
  }
  return { top, height: Math.min(bottom - top, 1100) };
}

export function FestiveSnow({ script, calm = false }: { script: string; calm?: boolean }) {
  const path = usePathname();
  const canvas = useRef<HTMLCanvasElement>(null);
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  // Scripts don't run when a page is reached by an in-app link, so check the dates here too.
  useEffect(() => {
    if (root().hasAttribute("data-fx")) return;
    const s = document.createElement("script");
    s.textContent = script;
    document.head.append(s);
    s.remove();
  }, [script]);

  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx || calm || !root().hasAttribute("data-fx")) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, raf = 0, last = 0, seen = true;
    let flakes: { x: number; y: number; r: number; v: number; s: number; p: number; a: number }[] = [];

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      for (const f of flakes) {
        // Fade out over the last stretch, so flakes settle instead of being cut off at the white page.
        ctx.globalAlpha = f.a * Math.min(1, Math.max(0, (h - f.y) / 40));
        ctx.beginPath();
        ctx.arc(f.x + Math.sin(t / 1400 + f.p) * f.s, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = t - last;
      if (dt < 30) return; // about 30 frames a second is plenty, and kinder to batteries
      last = t;
      for (const f of flakes) {
        f.y += (f.v * Math.min(dt, 100)) / 1000;
        if (f.y > h) { f.y = -6; f.x = Math.random() * w; }
      }
      draw(t);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (reduced.matches || root().hasAttribute("data-fx-still")) { ctx.clearRect(0, 0, w, h); return; }
      if (seen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const fit = () => {
      const area = navyArea();
      const nw = root().clientWidth, nh = Math.round(area?.height ?? 0);
      c.style.transform = `translateY(${Math.round(area?.top ?? 0)}px)`;
      if (nw === w && nh === h) return;
      w = nw; h = nh;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr; c.height = h * dpr;
      c.style.width = `${w}px`; c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(70, Math.round((w * h) / 9000));
      flakes = Array.from({ length: n }, () => {
        const r = 0.9 + Math.random() ** 2 * 2.4;
        return { x: Math.random() * w, y: Math.random() * h, r, v: 14 + r * 9, s: 4 + Math.random() * 10, p: Math.random() * 6.3, a: 0.35 + Math.random() * 0.45 };
      });
      run();
    };
    const size = new ResizeObserver(fit);
    size.observe(document.body);
    const view = new IntersectionObserver(([e]) => { seen = Boolean(e?.isIntersecting); run(); });
    view.observe(c);
    document.addEventListener("visibilitychange", run);
    window.addEventListener("festive:still", run);
    reduced.addEventListener("change", run);
    fit();
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", run);
      window.removeEventListener("festive:still", run);
      reduced.removeEventListener("change", run);
    };
  }, [path, mounted, calm]);

  const toggle = () => {
    const still = root().toggleAttribute("data-fx-still");
    try { if (still) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY); } catch { /* private browsing: applies to this page only */ }
    window.dispatchEvent(new Event("festive:still"));
  };

  return (
    <>
      <button type="button" className="fx-toggle" onClick={toggle}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M9.500 3.500L12 6l2.500-2.500M9.500 20.500L12 18l2.500 2.500M3.500 11l3-.8-.8-3M20.500 13l-3 .8.8 3M20.500 11l-3-.8.8-3M3.500 13l3 .8-.8 3" /></svg>
        <span className="off">Stop the Snow</span><span className="on">Let It Snow</span>
      </button>
      {mounted && !calm ? createPortal(<canvas ref={canvas} className="fx-snow" aria-hidden="true" />, document.body) : null}
    </>
  );
}
