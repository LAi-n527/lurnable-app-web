// HARD RULE (Nithya, 23 Dec 2026): B2B and Aalam dashboards are never touched by this site.
// These paths always pass straight through, unchanged, to the old app. Nothing here may redirect them,
// hide them from search, rewrite them elsewhere (e.g. to lurnable.ai) or build a page over them.
// The build fails if anything tries to (see assertNotProtected, called from next.config.ts).
export const PROTECTED_B2B = [
  "/school", "/schools", "/school-login", "/school-admin", "/student-login", "/advisor-login", "/advisor",
  "/teacher-login", "/parent-login", "/parent-portal", "/parent-access", "/mentor-login", "/mentor",
  "/s", "/join", "/recommend", "/stakeholder-input", "/aalam-career-fair", "/api/b2b", "/api/school-admin",
];

const hits = (path: string) =>
  PROTECTED_B2B.some((p) => path === p || path.startsWith(p + "/") || path.startsWith(p + ":") || path.startsWith(p + "("));

export function assertNotProtected(paths: string[], what: string) {
  const bad = paths.filter(hits);
  if (bad.length) throw new Error(`${what} must not touch B2B/Aalam paths: ${bad.join(", ")}`);
}
