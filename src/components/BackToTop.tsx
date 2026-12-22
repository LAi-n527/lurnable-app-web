"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/** Appears after about 600px of scrolling (founder's request, 21 Dec 2026). */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a href="#top" className={`to-top${show ? " show" : ""}`} aria-label="Back to top" title="Back to Top" tabIndex={show ? 0 : -1}>
      <Icon name="up" />
    </a>
  );
}
