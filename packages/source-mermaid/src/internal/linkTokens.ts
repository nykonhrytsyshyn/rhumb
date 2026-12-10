/**
 * Handwritten readers for Mermaid link tokens (`-->`, `---`, `==>`, `-.->`).
 *
 * These deliberately avoid regular expressions: patterns such as `\.+->`
 * backtrack polynomially on long runs of repeated characters, and the input
 * is untrusted. Every function here walks each character at most once.
 */

function runLength(text: string, index: number, char: string): number {
  let end = index;

  while (text.charAt(end) === char) {
    end += 1;
  }

  return end - index;
}

/** Whether a `o` or `x` at `index` ends a link rather than starts a word. */
export function isMarkEnd(text: string, index: number): boolean {
  const char = text.charAt(index);

  return (
    (char === "o" || char === "x") &&
    (index + 1 >= text.length || " \t|".includes(text.charAt(index + 1)))
  );
}

/** What may end a link: `>`, or a circle or a cross, when a space follows. */
function readEnding(text: string, index: number): number | undefined {
  if (text.charAt(index) === ">") {
    return index + 1;
  }

  return isMarkEnd(text, index) ? index + 1 : undefined;
}

/** `-{2,}` or `={2,}` with an ending, or `-{3,}` / `={3,}` without, at `index`. */
function readRepeated(
  text: string,
  index: number,
  char: "-" | "=",
): number | undefined {
  const count = runLength(text, index, char);

  if (count < 2) {
    return undefined;
  }

  const ending = readEnding(text, index + count);

  if (ending !== undefined) {
    return ending;
  }

  return count >= 3 ? index + count : undefined;
}

/** `\.+-` optionally followed by an ending, anchored at `index` (first dot). */
function readDotted(text: string, index: number): number | undefined {
  const dots = runLength(text, index, ".");

  if (dots === 0 || text.charAt(index + dots) !== "-") {
    return undefined;
  }

  const end = index + dots + 1;

  return readEnding(text, end) ?? end;
}

/** End offset of a link token that closes a labelled link, e.g. `-->` or `.->`. */
export function readClosingToken(
  text: string,
  index: number,
): number | undefined {
  const first = text.charAt(index);

  return first == "-" || first == "="
    ? readRepeated(text, index, first)
    : first == "."
      ? readDotted(text, index)
      : undefined;
}

/**
 * End offset of a token that has a mark at its start, anchored at it: `<-->`,
 * `<==>`, `<-.->`, `o--o`, `x--x`, `<--`, `o--` and so on. Two dashes are
 * enough here, since the start already tells it is a link.
 */
function readMarkedToken(text: string, index: number): number | undefined {
  const at = index + 1;
  const first = text.charAt(at);

  if (first === "-" && text.charAt(at + 1) === ".") {
    return readDotted(text, at + 1);
  }

  if (first === "-" || first === "=") {
    const count = runLength(text, at, first);

    return count < 2 ? undefined : (readEnding(text, at + count) ?? at + count);
  }

  return undefined;
}

/** The character a link may start with besides its dashes. */
export function isStartMark(char: string): boolean {
  return char === "<" || char === "o" || char === "x";
}

/** End offset of a standalone link token, e.g. `-->`, `==>`, `-.->`, `<-->`. */
export function readStandaloneToken(
  text: string,
  index: number,
): number | undefined {
  const first = text.charAt(index);

  if (isStartMark(first)) {
    return readMarkedToken(text, index);
  }

  return first === "="
    ? readRepeated(text, index, first)
    : first === "-"
      ? (readRepeated(text, index, first) ??
        (text.charAt(index + 1) === "."
          ? readDotted(text, index + 1)
          : undefined))
      : undefined;
}
