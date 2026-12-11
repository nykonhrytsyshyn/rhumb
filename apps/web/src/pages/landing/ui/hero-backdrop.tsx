import type { CSSProperties, JSX } from "react";

import { cn } from "@shared/lib/cn";

import { useParticleGradient } from "../model/use-particle-gradient";
import { useScrollRotation } from "../model/use-scroll-rotation";

const SPOKES = [0, 45, 90, 135] as const;
const INTRO_TURN = -220;

export interface HeroBackdropProps {
  readonly introPlaying: boolean;
  readonly onIntroDone?: (() => void) | undefined;
}

/** How far a wheel part spins in before it settles, matching its scroll speed. */
function introTurn(speed: number): CSSProperties {
  return {
    "--intro-turn": `${String(INTRO_TURN * speed)}deg`,
  } as CSSProperties;
}

export function HeroBackdrop({
  introPlaying,
  onIntroDone,
}: HeroBackdropProps): JSX.Element {
  const canvas = useParticleGradient();
  const lines = useScrollRotation();

  return (
    <div aria-hidden="true" className="absolute inset-0">
      <canvas ref={canvas} className="size-full bg-background" />

      {/* Hides only the gradient: the wheel and the logo stay above it. */}
      {introPlaying ? (
        <div
          className="intro-veil absolute inset-0 bg-background"
          onAnimationEnd={onIntroDone}
        />
      ) : null}

      <svg
        ref={lines}
        viewBox="-368 -228 736 456"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full fill-none stroke-white/35 mix-blend-difference"
        strokeDasharray="3 3"
      >
        <g className={cn(introPlaying && "intro-wheel")} style={introTurn(1)}>
          <g data-spin="1">
            <circle r="262" vectorEffect="non-scaling-stroke" />
          </g>
        </g>

        <g
          className={cn(introPlaying && "intro-wheel")}
          style={introTurn(-0.6)}
        >
          <g data-spin="-0.6">
            <circle r="372" vectorEffect="non-scaling-stroke" />
          </g>
        </g>

        <g
          className={cn(introPlaying && "intro-wheel")}
          style={introTurn(0.35)}
        >
          <g data-spin="0.35" className="stroke-white/15">
            {SPOKES.map((angle) => (
              <line
                key={angle}
                x1="-900"
                x2="900"
                transform={`rotate(${String(angle)})`}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
