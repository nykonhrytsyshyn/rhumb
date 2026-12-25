import { useEffect, useState } from "react";

import { LANDING_SECTIONS, type LandingSectionId } from "../../config/sections";

/** The section of the landing page that is crossing the middle of the screen. */
export function useActiveSection(): LandingSectionId {
  const [active, setActive] = useState<LandingSectionId>("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = LANDING_SECTIONS.find(
            (section) =>
              section.id ===
              (entry.target as HTMLElement).dataset.landingSection,
          )?.id;

          if (entry.isIntersecting && id !== undefined) {
            setActive(id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const section of LANDING_SECTIONS) {
      const element = document.getElementById(section.id);

      if (element !== null) {
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return active;
}
