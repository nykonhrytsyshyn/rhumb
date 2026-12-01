import type { JSX } from "react";

export function ArtBlocks(): JSX.Element {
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
      <rect x="22" y="10" width="40" height="22" rx="11" />
      <path d="M118 10l16 11-16 11-16-11z" />
      <path d="M30 52h36l-8 24H22z" />
      <path d="M100 64l7-12h20l7 12-7 12h-20z" />
    </svg>
  );
}
