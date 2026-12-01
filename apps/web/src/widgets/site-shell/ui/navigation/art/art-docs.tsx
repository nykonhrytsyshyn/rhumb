import type { JSX } from "react";

export function ArtDocs(): JSX.Element {
  return (
    <svg
      className="h-full w-auto max-w-full"
      viewBox="0 0 160 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect x="44" y="8" width="72" height="74" />
      <path d="M54 22h30M54 32h52M54 42h44M54 52h52" />
      <path d="M66 62l-6 5 6 5M88 62l6 5-6 5M80 61l-4 12" />
      <path d="M116 18h14v64H58" strokeDasharray="2 3" />
    </svg>
  );
}
