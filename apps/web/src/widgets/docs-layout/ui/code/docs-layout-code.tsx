import { type JSX, type ReactNode, useId } from "react";

import { IconCode } from "@tabler/icons-react";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@shared/ui/code-block";

export interface DocsLayoutCodeProps {
  /** The plain source, as the copy button gives it. */
  readonly code: string;
  /** The same source split into lines, highlighted or not. */
  readonly lines: readonly ReactNode[];
  readonly language: string | undefined;
}

export function DocsLayoutCode({
  code,
  lines,
  language,
}: DocsLayoutCodeProps): JSX.Element {
  const id = useId();

  return (
    <CodeBlock size="sm">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <IconCode />
          {language ?? "text"}
        </CodeBlockTitle>

        <CodeBlockActions>
          <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
      </CodeBlockHeader>

      <CodeBlockContent id={id} lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
