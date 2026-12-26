import type { JSX } from "react";

import { useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";

import { LANDING_SECTIONS } from "../../config/sections";
import { useActiveSection } from "../../model/use-active-section";
import { useScrollToSection } from "../../model/use-scroll-to-section";

export function SectionRail(): JSX.Element {
  const t = useT();
  const active = useActiveSection();
  const scrollToSection = useScrollToSection();

  return (
    <nav
      aria-label="Sections"
      className="pointer-events-none fixed top-1/2 right-6 z-rail hidden -translate-y-1/2 text-right 2xl:block"
    >
      <ul className="pointer-events-auto flex flex-col items-end gap-1.5">
        {LANDING_SECTIONS.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                scrollToSection(event, section.id);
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
