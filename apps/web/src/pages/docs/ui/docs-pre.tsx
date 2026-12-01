import {
  type ComponentProps,
  type JSX,
  type ReactNode,
  isValidElement,
} from "react";

import { DocsCode } from "./docs-code";

interface CodeProps {
  readonly className?: string;
  readonly children?: ReactNode;
}

export function DocsPre({ children }: ComponentProps<"pre">): JSX.Element {
  const code = isValidElement<CodeProps>(children) ? children.props : {};
  const language = /language-([\w-]+)/.exec(code.className ?? "")?.[1];
  const source = typeof code.children === "string" ? code.children : "";

  return <DocsCode code={source.replace(/\n$/, "")} language={language} />;
}
