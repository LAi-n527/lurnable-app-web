"use client";
import { useRef, useState, type CSSProperties } from "react";

/** The base class the design boards' logic extends: state plus setState. */
export class DCLogic {
  state: Record<string, unknown> = {};
  props: Record<string, unknown>;
  constructor(props: Record<string, unknown> = {}) {
    this.props = props;
  }
  setState(patch: Record<string, unknown>) {
    this.state = { ...this.state, ...patch };
  }
  renderVals(): Record<string, unknown> {
    return {};
  }
}

/** Runs a board's logic as a React hook; any setState re-renders the page. */
export function useBoard(Logic: new (p: Record<string, unknown>) => DCLogic, props: Record<string, unknown> = {}) {
  const [, bump] = useState(0);
  const ref = useRef<DCLogic | null>(null);
  if (!ref.current) {
    const inst = new Logic(props);
    const set = inst.setState.bind(inst);
    inst.setState = (patch) => {
      set(patch);
      bump((n) => n + 1);
    };
    ref.current = inst;
  }
  return ref.current.renderVals();
}

/** Turns a CSS text string ("color:#fff;padding:4px") into a React style object. */
export function css(s: unknown): CSSProperties | undefined {
  if (s == null || s === "") return undefined;
  if (typeof s === "object") return s as CSSProperties;
  const out: Record<string, string> = {};
  let depth = 0, buf = "";
  const parts: string[] = [];
  for (const ch of String(s)) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === ";" && depth === 0) { parts.push(buf); buf = ""; } else buf += ch;
  }
  parts.push(buf);
  for (const p of parts) {
    const i = p.indexOf(":");
    if (i < 0) continue;
    let k = p.slice(0, i).trim();
    const v = p.slice(i + 1).trim();
    if (!k) continue;
    if (!k.startsWith("--")) k = k.replace(/-([a-z])/g, (_m, c) => c.toUpperCase());
    out[k] = v;
  }
  return out as CSSProperties;
}
