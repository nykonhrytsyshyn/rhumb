import type { JSX } from "react";

export interface IsoBlueprintProps {
  readonly width: number;
  readonly height: number;
  readonly unit: string;
}

const SCALE = 6;

export function IsoBlueprint({
  width,
  height,
  unit,
}: IsoBlueprintProps): JSX.Element {
  const w = width * SCALE;
  const h = height * SCALE;
  const x = 60;
  const y = 40;

  return (
    <svg
      viewBox={`0 0 ${String(w + 140)} ${String(h + 90)}`}
      className="h-40 w-auto max-w-full text-foreground"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <rect x={x} y={y} width={w} height={h} strokeWidth="1.5" />

      <path
        d={`M${String(x)} ${String(y - 16)}h${String(w)}M${String(x)} ${String(y - 22)}v12M${String(x + w)} ${String(y - 22)}v12`}
        className="text-muted-foreground"
      />
      <path
        d={`M${String(x + w + 16)} ${String(y)}v${String(h)}M${String(x + w + 10)} ${String(y)}h12M${String(x + w + 10)} ${String(y + h)}h12`}
        className="text-muted-foreground"
      />
      <path
        d={`M${String(x)} ${String(y + h + 14)}h${String(w)}`}
        strokeDasharray="2 4"
        className="text-muted-foreground"
      />

      <g fill="currentColor" stroke="none" className="font-mono text-[11px]">
        <text x={x + w / 2} y={y - 26} textAnchor="middle">
          {`${String(width)} ${unit}`}
        </text>
        <text x={x + w + 26} y={y + h / 2 + 4}>
          {`${String(height)} ${unit}`}
        </text>
      </g>
    </svg>
  );
}
