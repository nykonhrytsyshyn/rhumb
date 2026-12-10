---
"@nykon/rhumb": minor
"@nykon/rhumb-cli": minor
---

Add the circle and cross ends of Mermaid's links: `A --o B` and `A --x B`, with
dashed and thick forms (`-.-o`, `==x`) and a mark at either end (`o--o`, `x--x`,
`o-->`, `<--x`). The mark has to be followed by a space, so a block whose name
starts with `o` or `x` is not taken for one. Mermaid's invisible link `~~~` and
link names such as `e1@-->` are still rejected, now with a message that says
what they are instead of asking for a link.
