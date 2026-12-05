---
title: "Lines and labels"
description: "Arrows, plain, dashed and thick lines, labels on lines, omission and communication links. Mermaid-only line types are rejected."
group: "Reference"
order: 5
---

# Lines and labels

| Write | Meaning |
| --- | --- |
| `A --> B` | Line with an arrow |
| `A --- B` | Line without an arrow |
| `A -.-> B` | Dashed line with an arrow |
| `A -.- B` | Dashed line without an arrow |
| `A ==> B` | Thick line |
| `A -->\|text\| B` | Label on a line |
| `A -- text --> B` | The same; spaces around the text |
| `A -->\|...\| B` | Omission: blocks left out |
| `A -->\|~\| B` | Communication link (zigzag) |

Longer runs such as `--->` mean the same. Mermaid's `--o`, `--x` and `<-->` are not supported.
