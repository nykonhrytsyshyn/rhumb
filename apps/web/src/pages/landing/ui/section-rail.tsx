import type { JSX } from "react";

import { useNavigate } from "@tanstack/react-router";

import { useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";

import { LANDING_SECTIONS } from "../config/sections";
import { hashScrollOptions } from "../lib/hash-scroll-options";
import { useActiveSection } from "../model/use-active-section";

export function SectionRail(): JSX.Element {
  const t = useT();
  const active = useActiveSection();
  const navigate = useNavigate();

  return (
    <nav
      aria-label="Sections"
      className="pointer-events-none fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 text-right 2xl:block"
    >
      <ul className="pointer-events-auto flex flex-col items-end gap-1.5">
        {LANDING_SECTIONS.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                // Let the browser handle new-tab and copy-link gestures.
                if (
                  event.button !== 0 ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                ) {
                  return;
                }

                // The router scrolls to the hash itself; left alone it jumps.
                event.preventDefault();
                void navigate({
                  hash: section.id,
                  replace: true,
                  resetScroll: false,
                  hashScrollIntoView: hashScrollOptions(),
                });
              }}
              aria-current={active === section.id ? "true" : undefined}
              className={cn(
                "font-mono text-[11px] tracking-[0.14em] uppercase transition-all",
                active === section.id
                  ? "text-foreground"
                  : "text-muted-foreground/60 hover:text-foreground",
              )}
            >
              {active === section.id ? "-- " : ""}
              {t(section.label)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
