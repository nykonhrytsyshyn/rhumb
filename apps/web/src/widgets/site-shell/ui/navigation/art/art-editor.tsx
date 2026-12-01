import type { JSX } from "react";

export function ArtEditor(): JSX.Element {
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
      <rect x="62" y="6" width="36" height="12" rx="6" />
      <path d="M80 18v8M77 23l3 3 3-3" />
      <path d="M80 26l22 12-22 12-22-12z" />
      <path d="M102 38h22v26M121 61l3 3 3-3" />
      <path d="M80 50v8M77 55l3 3 3-3" />
      <rect x="62" y="58" width="36" height="14" />
      <rect x="108" y="64" width="30" height="14" />
      <path d="M80 72v10" strokeDasharray="2 3" />
    </svg>
  );
}
