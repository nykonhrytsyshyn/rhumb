---
title: "Blocks"
description: "Pick the block by what the step means, not by looks. In the forms below, A is any identifier. Click a form to copy it."
group: "Reference"
order: 3
---

# Blocks

Pick the block by what the step means, not by looks. In the forms below, A is any identifier. Click a form to copy it.

| Write | Meaning |
| --- | --- |
| `A["text"]` | Process |
| `A(["text"])` | Start or end |
| `A{"text"}` | Decision |
| `A[/"text"/]` | Input or output |
| `A{{"text"}}` | Preparation, head of a counted loop |
| `A[["text"]]` | Predefined process, a call |
| `A(("text"))` | Connector |
| `A[)"text"(]` | Stored data |
| `A[#"text"#]` | Internal storage |
| `A(@"text"@)` | Sequential-access storage |
| `A[("text")]` | Direct-access storage |
| `A[~"text"~]` | Document |
| `A[~~"text"~~]` | Paper tape |
| `A[^"text"^]` | Manual input |
| `A[:"text":]` | Card |
| `A(="text"=)` | Display |
| `A[\"text"/]` | Manual operation |
| `A[=]` | Parallel actions, no text |
| `A{^"name: text"^}` | Loop limit: start |
| `A{_"name"_}` | Loop limit: end |
| `A(>"X">)` | Transfer of control (one letter) |
| `A[*"text"*]` | Comment |

> **Tip.** Input or output is the general block. Use manual input only for typing, display only for a screen and document only for print.
