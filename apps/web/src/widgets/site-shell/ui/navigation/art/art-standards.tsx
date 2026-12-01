import type { JSX } from "react";

export function ArtStandards(): JSX.Element {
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
      <rect x="50" y="26" width="60" height="30" />
      <path d="M50 16h60M50 12v8M110 12v8M54 16l4-2v4zM106 16l-4-2v4z" />
      <path d="M124 26v30M120 26h8M120 56h8" />
      <path d="M50 70h60" strokeDasharray="1 4" />
      <path d="M62 41h36M80 33v16" strokeDasharray="2 3" />
    </svg>
  );
}
