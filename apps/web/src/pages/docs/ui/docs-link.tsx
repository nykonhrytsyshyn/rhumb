import type { ComponentProps, JSX } from "react";

import { Link } from "@tanstack/react-router";

import { useLocalizedPath } from "@widgets/site-shell";

const FILE = /\.[a-z0-9]+$/i;

export function DocsLink({
  href,
  children,
  ...props
}: ComponentProps<"a">): JSX.Element {
  const localize = useLocalizedPath();

  if (href?.startsWith("/") === true && !FILE.test(href.split("#")[0] ?? "")) {
    return (
      <Link to={localize(href)} {...props}>
        {children}
      </Link>
    );
  }

  const external = href?.startsWith("http") === true;

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
