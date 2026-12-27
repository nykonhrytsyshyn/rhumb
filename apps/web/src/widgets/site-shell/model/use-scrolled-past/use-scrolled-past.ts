import { useEffect, useState } from "react";

/** True once the element with the given id has scrolled out of the top. */
export function useScrolledPast(id: string | null): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (id === null) {
      return;
    }

    function update(): void {
      const element = document.getElementById(id ?? "");

      setPast(element !== null && element.getBoundingClientRect().bottom < 80);
    }

    update();
    window.addEventListener("scroll", update, { capture: true, passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [id]);

  return id === null ? true : past;
}
