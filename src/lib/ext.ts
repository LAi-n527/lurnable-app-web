/** Links to other websites open in a new tab; links within lurnable.com stay in the same tab. */
export const ext = (href: string) => (/^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});
