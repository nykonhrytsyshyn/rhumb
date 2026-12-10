import { StreamLanguage, type StreamParser } from "@codemirror/language";

interface MermaidState {
  quoted: boolean;
}

const MARK_END = "(?:>|[ox](?=\\s|\\||$))?";
const ARROW = new RegExp(
  `<?(?:-{2,}${MARK_END}|={2,}${MARK_END}|-\\.+-${MARK_END})|<(?:-{2}|={2})|-{3,}|={3,}`,
);
const MARKED_START = new RegExp(
  `[ox](?:-{2,}${MARK_END}|={2,}${MARK_END}|-\\.+-${MARK_END})`,
);
const SHAPE_BRACKET = new RegExp(
  [
    "@\\{",
    "\\[=\\]",
    "\\[~~|~~\\]",
    "\\(\\[|\\]\\)",
    "\\[\\[|\\]\\]",
    "\\[\\/|\\/\\]",
    "\\[\\\\|\\\\\\]",
    "\\(\\(|\\)\\)",
    "\\{\\{|\\}\\}",
    "\\[\\(|\\)\\]",
    "\\[\\)|\\(\\]",
    "\\[[#~^:*]|[#~^:*]\\]",
    "\\([@=>]|[@=>]\\)",
    "\\{[\\^_]|[\\^_]\\}",
    "[[\\]{}()]",
  ].join("|"),
);
const PROPERTY =
  /(?:shape|label|ident|desc|input|ref|stack|loop|side|legend)(?=\s*:)/;

/** Reads to the end of quoted text, stepping over an escaped `\"`. */
function readQuoted(
  stream: Parameters<StreamParser<MermaidState>["token"]>[0],
  state: MermaidState,
): void {
  while (!stream.eol()) {
    const char = stream.next();

    if (char === "\\" && stream.peek() === '"') {
      stream.next();
    } else if (char === '"') {
      state.quoted = false;
      break;
    }
  }
}

/** Token parser for the supported flowchart subset of Mermaid. */
export const mermaidStreamParser: StreamParser<MermaidState> = {
  name: "mermaid-flowchart",

  startState: () => ({ quoted: false }),

  token(stream, state) {
    if (state.quoted) {
      readQuoted(stream, state);

      return "string";
    }

    if (stream.eatSpace()) {
      return null;
    }

    if (stream.match(/%%.*/)) {
      return "comment";
    }

    if (stream.sol() && stream.match(/(?:flowchart|graph)\b/)) {
      return "keyword";
    }

    if (stream.match(/\b(?:subgraph|end)\b/)) {
      return "keyword";
    }

    if (stream.match(PROPERTY)) {
      return "propertyName";
    }

    if (stream.match(/\b(?:TD|TB|BT|LR|RL)\b/)) {
      return "atom";
    }

    if (stream.match(ARROW)) {
      return "operator";
    }

    if (
      /[ox]/.test(stream.peek() ?? "") &&
      /\s/.test(stream.string.charAt(stream.pos - 1)) &&
      stream.match(MARKED_START)
    ) {
      return "operator";
    }

    if (stream.match(/\|\s*"(?:[^"\\]|\\.)*"\s*\||\|[^|]*\|/)) {
      return "string";
    }

    if (stream.eat('"')) {
      state.quoted = true;
      readQuoted(stream, state);

      return "string";
    }

    if (stream.eat("&")) {
      return "operator";
    }

    if (stream.match(SHAPE_BRACKET)) {
      return "bracket";
    }

    if (stream.match(/[\p{L}\p{N}_]+(?:-[\p{L}\p{N}_]+)*/u)) {
      return "variableName";
    }

    stream.next();

    return null;
  },
};

export const mermaidLanguage = StreamLanguage.define(mermaidStreamParser);
