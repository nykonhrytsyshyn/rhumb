import type { JSX } from "react";

import { DocsLayout } from "@widgets/docs-layout";

import { useHighlightedLines } from "../../model/use-highlighted-lines";

export interface DocsCodeProps {
  readonly code: string;
  readonly language: string | undefined;
}

export function DocsCode({ code, language }: DocsCodeProps): JSX.Element {
  const lines = useHighlightedLines(code, language);

  return <DocsLayout.Code code={code} lines={lines} language={language} />;
}
