import type { TranslationKey } from "@shared/i18n";

export type DocsRow = readonly [code: string, key: TranslationKey];

export const DOCS_BLOCK_ROWS: readonly DocsRow[] = [
  ['A["Process"]', "docs.blocks.process"],
  ['A(["Start"])', "docs.blocks.terminator"],
  ['A{"Decision"}', "docs.blocks.decision"],
  ['A[/"Input"/]', "docs.blocks.io"],
  ['A{{"Preparation"}}', "docs.blocks.preparation"],
  ['A[["Predefined"]]', "docs.blocks.predefined"],
  ['A(("Link"))', "docs.blocks.connector"],
  ['A[)"Stored data"(]', "docs.blocks.storedData"],
  ['A[#"Internal"#]', "docs.blocks.internalStorage"],
  ['A(@"Sequential"@)', "docs.blocks.sequentialStorage"],
  ['A[("Database")]', "docs.blocks.directStorage"],
  ['A[~"Document"~]', "docs.blocks.document"],
  ['A[~~"Paper tape"~~]', "docs.blocks.paperTape"],
  ['A[^"Manual input"^]', "docs.blocks.manualInput"],
  ['A[:"Card":]', "docs.blocks.card"],
  ['A(="Display"=)', "docs.blocks.display"],
  ['A[\\"Manual"/]', "docs.blocks.manualOperation"],
  ["A[=]", "docs.blocks.parallel"],
  ['A{^"i: 1..n"^}', "docs.blocks.loopStart"],
  ['A{_"i"_}', "docs.blocks.loopEnd"],
  ['A(>"X">)', "docs.blocks.transfer"],
  ['A[*"Comment"*]', "docs.blocks.comment"],
];

export const DOCS_EXTRA_ROWS: readonly DocsRow[] = [
  ["shape: doc", "docs.extras.shape"],
  ['ident: "P1"', "docs.extras.ident"],
  ['desc: "text"', "docs.extras.desc"],
  ['input: "text"', "docs.extras.input"],
  ['ref: "X84"', "docs.extras.ref"],
  ["stack: 3", "docs.extras.stack"],
  ['loop: "i"', "docs.extras.loop"],
  ["side: left", "docs.extras.side"],
  ['legend: "text"', "docs.extras.legend"],
];

export const DOCS_LINE_ROWS: readonly DocsRow[] = [
  ["A --> B", "docs.lines.solid"],
  ["A --- B", "docs.lines.plain"],
  ["A -.-> B", "docs.lines.dashed"],
  ["A -.- B", "docs.lines.dashedPlain"],
  ["A ==> B", "docs.lines.thick"],
  ["A <--> B", "docs.lines.twoWay"],
  ["A <-- B", "docs.lines.reverse"],
  ["A --o B", "docs.lines.circle"],
  ["A --x B", "docs.lines.cross"],
  ["A o--o B", "docs.lines.bothMarks"],
  ["A -->|text| B", "docs.lines.label"],
  ["A -- text --> B", "docs.lines.labelSpaced"],
  ["A--text-->B", "docs.lines.labelTight"],
  ['A -->|"a | b"| B', "docs.lines.labelQuoted"],
  ["A --> B & C", "docs.lines.fanOut"],
  ["A & B --> C", "docs.lines.fanIn"],
  ["A -->|...| B", "docs.lines.skip"],
  ["A -->|~| B", "docs.lines.channel"],
];

export const DOCS_FRAME_ROWS: readonly DocsRow[] = [
  ['subgraph S ["Title"] ... end', "docs.frames.frameBlock"],
  ['subgraph "Title" ... end', "docs.frames.frameTitled"],
  ['N[*"text"*] -.- A', "docs.frames.commentBlock"],
  ['N[*"text"*] -.- S', "docs.frames.commentFrame"],
];

export const DOCS_ERROR_ROWS: readonly DocsRow[] = [
  ['"style" is not supported yet', "docs.errors.unsupported"],
  ['"direction" is not supported', "docs.errors.direction"],
  ["Expected a link such as -->", "docs.errors.link"],
  ['Expected "]" after quoted text', "docs.errors.quote"],
  ['An invisible link ("~~~") is not supported', "docs.errors.invisible"],
  ['Edge identifiers such as "e1@-->" are not supported', "docs.errors.edgeId"],
  ["Expected a node identifier", "docs.errors.nodeId"],
  ['Unknown shape "..."', "docs.errors.shape"],
  ['Missing "end" for the subgraph "..."', "docs.errors.end"],
  ['The frame "..." holds no blocks', "docs.errors.empty"],
  ['The comment "..." is not linked to a block or a frame', "docs.errors.note"],
  ['The loop "..." has no end to match', "docs.errors.loop"],
  ['Diagram type "..." is not supported yet', "docs.errors.type"],
];
