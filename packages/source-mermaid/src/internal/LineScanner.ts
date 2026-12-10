import { DiagramSyntaxError } from "@rhumb/kernel";

import {
  isMarkEnd,
  isStartMark,
  readClosingToken,
  readStandaloneToken,
} from "./linkTokens";

const LABELLED_OPENERS = ["--", "==", "-."] as const;

/**
 * What may not follow an opener for a label to start right after it: these
 * make the opener part of a link token such as `-->`, `===` or `-..-`.
 */
const LINK_CONTINUATIONS = "->=.";

/**
 * Where the quoted text that starts at `open` ends: at the next `"` that is
 * not written `\"`. When no such quote follows, a backslash is plain text and
 * the first `"` ends it, so that a label such as `"C:\dir\"` still reads.
 */
export function findQuoteEnd(text: string, open: number): number {
  for (let at = open + 1; at < text.length; at += 1) {
    const char = text.charAt(at);

    if (char === "\\" && text.charAt(at + 1) === '"') {
      at += 1;
    } else if (char === '"') {
      return at;
    }
  }

  return text.indexOf('"', open + 1);
}

/** Turns the escapes of quoted text (`\"` and `#quot;`) into quotes. */
export function unescapeQuotes(raw: string): string {
  return raw.replaceAll('\\"', '"').replaceAll("#quot;", '"');
}

/** Cursor over a single statement of the source text. */
export class LineScanner {
  private position = 0;

  public constructor(
    private readonly text: string,
    private readonly line: number,
  ) {}

  public get atEnd(): boolean {
    this.skipSpaces();
    return this.position >= this.text.length;
  }

  public fail(message: string): never {
    throw new DiagramSyntaxError(message, this.line);
  }

  public skipSpaces(): void {
    while (this.text.charAt(this.position) === " ") {
      this.position += 1;
    }
  }

  /** Skips spaces and the commas that separate the entries of `@{ ... }`. */
  public skipSeparators(): void {
    while (/[ ,\t]/.test(this.text.charAt(this.position)) && !this.atTextEnd) {
      this.position += 1;
    }
  }

  private get atTextEnd(): boolean {
    return this.position >= this.text.length;
  }

  /** A value in `@{ ... }`: quoted text, or bare text up to a comma or `}`. */
  public readValue(): string {
    this.skipSpaces();

    if (this.text.charAt(this.position) === '"') {
      const end = findQuoteEnd(this.text, this.position);

      if (end === -1) {
        this.fail("Unterminated quoted text");
      }

      const quoted = unescapeQuotes(this.text.slice(this.position + 1, end));

      this.position = end + 1;

      return quoted;
    }

    let end = this.position;

    while (end < this.text.length && !",}".includes(this.text.charAt(end))) {
      end += 1;
    }

    const raw = this.text.slice(this.position, end);

    this.position = end;

    return raw.trim();
  }

  /**
   * Whether `open` at the cursor is closed by `close` later in the statement.
   * For a form added on top of Mermaid the text between must also not hold
   * the bracket that ends the block, so that `A[~x] --> B[~y~]` does not read
   * `x] --> B[~y` as one label.
   */
  public closes(open: string, close: string, strict: boolean): boolean {
    let at = this.position + open.length;

    while (this.text.charAt(at) === " ") {
      at += 1;
    }

    if (this.text.charAt(at) === '"') {
      const end = findQuoteEnd(this.text, at);

      if (end === -1) {
        return false;
      }

      at = end + 1;

      while (this.text.charAt(at) === " ") {
        at += 1;
      }

      return this.text.startsWith(close, at);
    }

    const end = this.text.indexOf(close, at);

    if (end === -1) {
      return false;
    }

    return !strict || !this.text.slice(at, end).includes(close.slice(-1));
  }

  public startsWith(token: string): boolean {
    return this.text.startsWith(token, this.position);
  }

  /** Whether the regex matches right at the cursor; nothing is consumed. */
  public lookingAt(pattern: RegExp): boolean {
    const sticky = new RegExp(pattern.source, `${pattern.flags}y`);

    sticky.lastIndex = this.position;

    return sticky.test(this.text);
  }

  /** Consumes the first regex match anchored at the cursor, if any. */
  public match(pattern: RegExp): RegExpExecArray | undefined {
    const sticky = new RegExp(pattern.source, `${pattern.flags}y`);
    sticky.lastIndex = this.position;
    const result = sticky.exec(this.text);

    if (result === null) {
      return undefined;
    }

    this.position += result[0].length;

    return result;
  }

  /**
   * Consumes the label between pipes that follows a link: `|text|`, or
   * `|"text"|` where the text may hold a pipe or an escaped quote.
   */
  public matchPipeLabel(): string | undefined {
    this.skipSpaces();

    if (this.text.charAt(this.position) !== "|") {
      return undefined;
    }

    let at = this.position + 1;

    while (this.text.charAt(at) === " ") {
      at += 1;
    }

    if (this.text.charAt(at) === '"') {
      const end = findQuoteEnd(this.text, at);
      let close = end + 1;

      while (end !== -1 && this.text.charAt(close) === " ") {
        close += 1;
      }

      if (end !== -1 && this.text.charAt(close) === "|") {
        const quoted = unescapeQuotes(this.text.slice(at + 1, end));

        this.position = close + 1;

        return quoted;
      }
    }

    return this.match(/\|([^|]*)\|/)?.[1] ?? undefined;
  }

  /** Consumes a standalone link token such as `-->`, `==>` or `-.->`. */
  public matchLink(): string | undefined {
    const end = readStandaloneToken(this.text, this.position);

    return end === undefined ? undefined : this.take(end);
  }

  /**
   * Consumes an opener (`--`, `==` or `-.`), a label and a closing link token,
   * where whitespace separates the label from both delimiters.
   *
   * The label ends at the first whitespace-preceded closing token. This is
   * hand-rolled rather than `opener\s+(.+?)\s+closer`: the overlapping
   * `\s+` / `.+?` / `\s+` backtracks polynomially on long runs of spaces.
   * Here every character is visited a bounded number of times, and a closing
   * token is only attempted at the start of a non-space run.
   */
  public matchLabelled():
    | {
        readonly opener: string;
        readonly label: string;
        readonly closer: string;
      }
    | undefined {
    const reverse = isStartMark(this.text.charAt(this.position)) ? 1 : 0;
    const opener = LABELLED_OPENERS.find((token) =>
      this.text.startsWith(token, this.position + reverse),
    );

    if (opener === undefined) {
      return undefined;
    }

    const afterOpener = this.position + reverse + opener.length;

    if (afterOpener >= this.text.length) {
      return undefined;
    }

    // `-- text -->` keeps its spaces; `--text-->` is read the same way, unless
    // what follows the opener makes it a link token on its own, as in `-->`.
    const spaced = LineScanner.isSpace(this.text, afterOpener);

    if (
      !spaced &&
      (LINK_CONTINUATIONS.includes(this.text.charAt(afterOpener)) ||
        isMarkEnd(this.text, afterOpener))
    ) {
      return undefined;
    }

    let labelStart = afterOpener;

    while (LineScanner.isSpace(this.text, labelStart)) {
      labelStart += 1;
    }

    for (let at = labelStart + 1; at < this.text.length; at += 1) {
      const startsRun = spaced
        ? LineScanner.isSpace(this.text, at - 1) &&
          !LineScanner.isSpace(this.text, at)
        : this.text.charAt(at) !== this.text.charAt(at - 1);

      if (!startsRun) {
        continue;
      }

      const end = readClosingToken(this.text, at);

      if (end !== undefined) {
        const label = this.text.slice(labelStart, at).trim();

        const head = reverse === 1 ? this.text.charAt(this.position) : "";

        this.position = end;

        return {
          opener: head + opener,
          label,
          closer: this.text.slice(at, end),
        };
      }
    }

    return undefined;
  }

  private take(end: number): string {
    const token = this.text.slice(this.position, end);

    this.position = end;

    return token;
  }

  private static isSpace(text: string, index: number): boolean {
    return index < text.length && /\s/.test(text.charAt(index));
  }

  public consume(token: string): void {
    this.position += token.length;
  }

  /** Reads up to `terminator`, honouring a quoted string at the start. */
  public readUntil(terminator: string): string {
    this.skipSpaces();

    if (this.text.charAt(this.position) === '"') {
      const end = findQuoteEnd(this.text, this.position);

      if (end === -1) {
        this.fail("Unterminated quoted text");
      }

      const quoted = unescapeQuotes(this.text.slice(this.position + 1, end));
      this.position = end + 1;

      this.skipSpaces();

      if (!this.startsWith(terminator)) {
        this.fail(`Expected "${terminator}" after quoted text`);
      }

      this.consume(terminator);

      return quoted;
    }

    const end = this.text.indexOf(terminator, this.position);

    if (end === -1) {
      this.fail(`Missing closing "${terminator}"`);
    }

    const raw = this.text.slice(this.position, end);
    this.position = end + terminator.length;

    return raw.trim();
  }
}
