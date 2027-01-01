import { useCallback, useState } from "react";
import type { RefCallback } from "react";

export function useSeen(): [RefCallback<Element>, boolean] {
  const [seen, setSeen] = useState(typeof IntersectionObserver === "undefined");

  const ref = useCallback((node: Element | null) => {
    if (node === null || typeof IntersectionObserver === "undefined") {
      return () => undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setSeen(true);
        observer.disconnect();
      }
    });

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  return [ref, seen];
}
