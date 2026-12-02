---
title: "Blocks by name and properties"
description: "Any block can also be written as A@{ shape: name, label: \"text\" } with the shape names Mermaid uses (`doc`, `sl-rect`, `trap-t`, `fork`, ...); Rhumb adds `seq-store`, `loop-start` and `loop-end`. The same braces ca"
group: "Reference"
order: 4
---

# Blocks by name and properties

Any block can also be written as `A@{ shape: name, label: "text" }` with the shape names Mermaid uses (`doc`, `sl-rect`, `trap-t`, `fork`, ...); Rhumb adds `seq-store`, `loop-start` and `loop-end`. The same braces carry the properties of a block, also after a short form: `A["text"]@{ ident: "P1" }`.

```rhumb
flowchart TD
  keys@{ shape: manual-input, label: "Keyboard", ident: "I1" } --> store@{ shape: db, label: "Orders" }
  store --> report@{ shape: docs, label: "Reports", desc: "A4" }
```

| Write | Meaning |
| --- | --- |
| `shape: doc` | Shape by name |
| `ident: "P1"` | Identifier above the block, on the left |
| `desc: "text"` | Description above the block, on the right |
| `input: "text"` | Description below the block, on the right |
| `ref: "X84"` | Stripe that points to a detailed sheet |
| `stack: 3` | Overlapping copies, 2 to 8 |
| `loop: "i"` | Name that joins the two loop limits |
| `side: left` | Side of a comment: right, left, top or bottom |
| `legend: "text"` | What the letter of a transfer stands for, shown under the diagram |

> **Warning.** Give the shape once: either in brackets or in `shape:`, never both.
