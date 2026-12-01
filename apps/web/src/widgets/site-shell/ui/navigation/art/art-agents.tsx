import type { JSX } from "react";

export function ArtAgents(): JSX.Element {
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
      <rect x="48" y="26" width="64" height="44" rx="8" />
      <path d="M80 26V14M76 10h8" />
      <rect x="62" y="40" width="10" height="10" />
      <rect x="88" y="40" width="10" height="10" />
      <path d="M68 60h24M48 44h-8M112 44h8M48 54h-8M112 54h8" />
      <path d="M130 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
    </svg>
  );
}
