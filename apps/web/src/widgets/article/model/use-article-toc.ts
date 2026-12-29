import { useEffect, useState } from "react";

const TOP_OFFSET = 90;

export function useArticleToc(ids: readonly string[]): ReadonlySet<string> {
  const [active, setActive] = useState("");
  const key = ids.join("|");

  useEffect(() => {
    let frame = 0;

    function measure(): void {
      const headings = key
        .split("|")
        .map((id) => document.getElementById(id))
        .filter((element): element is HTMLElement => element !== null);
      const visible = headings.filter((heading, index) => {
        const bottom =
          headings[index + 1]?.getBoundingClientRect().top ??
          heading.closest("article")?.getBoundingClientRect().bottom ??
          0;

        return (
          heading.getBoundingClientRect().top < window.innerHeight &&
          bottom > TOP_OFFSET
        );
      });

      setActive(visible.map((heading) => heading.id).join("|"));
    }

    function schedule(): void {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }

    schedule();
    window.addEventListener("scroll", schedule, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return new Set(active.split("|"));
}
