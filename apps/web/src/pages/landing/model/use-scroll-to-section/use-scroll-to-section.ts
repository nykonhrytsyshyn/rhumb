import { type MouseEvent, useCallback } from "react";

import { useNavigate } from "@tanstack/react-router";

import { hashScrollOptions } from "../../lib/hash-scroll-options";

export function useScrollToSection(): (
  event: MouseEvent<HTMLAnchorElement>,
  id: string,
) => void {
  const navigate = useNavigate();

  return useCallback(
    (event, id) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      void navigate({
        hash: id,
        replace: true,
        resetScroll: false,
        hashScrollIntoView: hashScrollOptions(),
      });
    },
    [navigate],
  );
}
