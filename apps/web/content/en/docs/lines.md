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
| `A <--> B` | Arrowhead at both ends (also `<-.->`, `<==>`) |
| `A <-- B` | Arrowhead at the start only (also `<-.-`, `<==`); the line still runs from A to B |
| `A --o B` | Line ending in a circle (also `-.-o`, `==o`) |
| `A --x B` | Line ending in a cross (also `-.-x`, `==x`) |
| `A o--o B`, `A x--x B` | A circle or a cross at both ends; the two ends are independent, so `o-->` and `<--x` work too |
| `A -->\|text\| B` | Label on a line |
| `A -- text --> B` | The same; spaces around the text |
| `A--text-->B` | The same; no spaces at all |
| `A -->\|"a \| b"\| B` | Label with a bar in it: put it in quotes |
| `A --> B & C` | One line to each of B and C |
| `A & B --> C` | One line from each of A and B |
| `A -->\|...\| B` | Omission: blocks left out |
| `A -->\|~\| B` | Communication link (zigzag) |

Longer runs such as `--->` mean the same. The `o` or `x` has to be followed by a space: `A --o B`, not `A --oB`. Mermaid's `~~~` (an invisible link) and link names such as `e1@-->` are not supported.
