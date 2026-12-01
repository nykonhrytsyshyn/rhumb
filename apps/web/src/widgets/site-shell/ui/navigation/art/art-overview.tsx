import type { JSX } from "react";

export function ArtOverview(): JSX.Element {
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
      <g
        className="origin-center transition-transform duration-700 group-hover:rotate-45"
        style={{ transformBox: "fill-box" }}
      >
        <path d="M80 8l7 28 28 9-28 9-7 28-7-28-28-9 28-9z" />
        <path d="M80 28v34M63 45h34" />
      </g>
      <circle cx="80" cy="45" r="38" strokeDasharray="1 4" />
    </svg>
  );
}
