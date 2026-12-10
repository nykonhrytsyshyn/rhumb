# @nykon/rhumb-cli

## 0.2.0

### Minor Changes

- dbafe7e: Add the circle and cross ends of Mermaid's links: `A --o B` and `A --x B`, with
  dashed and thick forms (`-.-o`, `==x`) and a mark at either end (`o--o`, `x--x`,
  `o-->`, `<--x`). The mark has to be followed by a space, so a block whose name
  starts with `o` or `x` is not taken for one. Mermaid's invisible link `~~~` and
  link names such as `e1@-->` are still rejected, now with a message that says
  what they are instead of asking for a link.
- 33b0a44: Accept more of Mermaid's flowchart syntax.
  
  - `&` joins blocks that take the same line: `A --> B & C` and `A & B --> C`.
  - A hyphen may stand between two characters of an identifier: `step-1`.
  - A link label may be written without spaces: `A--Yes-->B`.
  - A double quote inside quoted text is written `\"` or `#quot;`, and a quoted
    link label may hold a bar: `-->|"a | b"|`. A quoted link label no longer
    shows its quotes.
  - `subgraph "Title"` makes a frame that has only a title.
- 0bb01f6: Add two-way and reverse links. `A <--> B`, `A <-.-> B` and `A <==> B` have an
  arrowhead at both ends, for example for reading from and writing to a storage or
  for a two-way communication link (`A <-->|~| B`). `A <-- B`, `A <-.- B` and
  `A <== B` have one at the start only: the line still runs from the first block to
  the second, so the blocks keep the order they are written in. Labels work as on
  other links, either between bars or between the dashes (`A <-- text --> B`).

### Patch Changes

- b4fc121: Place a comment written as `shape: brace-l` or `shape: brace-r` on the side its
  brace faces away from, as Mermaid draws it: `brace-l` on the right of its block
  and `brace-r` on the left. An explicit `side` still wins. The README no longer
  lists `bolt` among the shape names, which Rhumb has never accepted.
- 528ae32: Fix text sitting too high in PNG, JPEG and WebP images drawn in Node.js. The
  renderer behind them ignores `dominant-baseline`, so every label was about a
  third of the font size above the middle of its block. Images now match the SVG
  and the web editor. The SVG output is unchanged.
- 38ad209: Explain why `direction` inside a `subgraph` is rejected: the whole diagram,
  frames included, follows the direction in its first line. The error used to say
  only that the statement was not supported yet.
- 2038cea: Fix a line without an arrowhead (`---`, `-.-`, `===`) cutting a line with one
  where both enter the same block. The line with the arrowhead now runs on whole
  into the block, and the line without one is brought onto its track, so no step
  is left where they meet.
- 7be3b70: Fix a loop line cutting the main flow where lines merge. When several lines that
  return to an earlier block shared a path before entering it, one of them could
  run on whole while the straight forward line into the same block stopped short
  with a stray arrowhead. The forward line now stays whole and the returning lines
  join it with their own arrowheads.

## 0.1.1

### Patch Changes

- 126c9d3: Maintenance release with no code changes. It is published from GitHub Actions
  through npm trusted publishing.

## 0.1.0

### Minor Changes

- b2b6aff: First public release.
