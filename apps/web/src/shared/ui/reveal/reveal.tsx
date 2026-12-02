import {
  type CSSProperties,
  type JSX,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { cn } from "@shared/lib/cn";

export interface RevealProps {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly as?: "div" | "li" | "article" | "section";
  readonly className?: string;
}

export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className,
}: RevealProps): JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (element === null) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-in={shown}
      style={{ "--d": `${String(delay)}ms` } as CSSProperties}
      className={cn("reveal", className)}
    >
      {children}
    </Tag>
  );
}
