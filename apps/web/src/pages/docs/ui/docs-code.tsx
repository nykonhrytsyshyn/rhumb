import {
  type JSX,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";

import { IconCode } from "@tabler/icons-react";

import { loadMermaidHighlighter } from "@widgets/source-editor";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@shared/ui/code-block";

const HIGHLIGHTED = new Set(["rhumb", "mermaid"]);

export interface DocsCodeProps {
  readonly code: string;
  readonly language: string | undefined;
}

export function DocsCode({ code, language }: DocsCodeProps): JSX.Element {
  const id = useId();
  const highlighted = language !== undefined && HIGHLIGHTED.has(language);
  const [highlight, setHighlight] = useState<
    ((value: string) => ReactNode[][]) | null
  >(null);

  useEffect(() => {
    if (!highlighted) {
      return;
    }

    let cancelled = false;

    loadMermaidHighlighter()
      .then((next) => {
        if (!cancelled) {
          setHighlight(() => next);
        }
      })
      .catch(() => {
        /* plain text fallback */
      });

    return () => {
      cancelled = true;
    };
  }, [highlighted]);

  const lines = useMemo<ReactNode[]>(
    () => (highlight !== null ? highlight(code) : code.split("\n")),
    [highlight, code],
  );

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
