---
"@nykon/rhumb": minor
"@nykon/rhumb-cli": minor
---

Accept more of Mermaid's flowchart syntax.

- `&` joins blocks that take the same line: `A --> B & C` and `A & B --> C`.
- A hyphen may stand between two characters of an identifier: `step-1`.
- A link label may be written without spaces: `A--Yes-->B`.
- A double quote inside quoted text is written `\"` or `#quot;`, and a quoted
  link label may hold a bar: `-->|"a | b"|`. A quoted link label no longer
  shows its quotes.
- `subgraph "Title"` makes a frame that has only a title.
