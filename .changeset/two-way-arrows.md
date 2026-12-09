---
"@nykon/rhumb": minor
"@nykon/rhumb-cli": minor
---

Add two-way and reverse links. `A <--> B`, `A <-.-> B` and `A <==> B` have an
arrowhead at both ends, for example for reading from and writing to a storage or
for a two-way communication link (`A <-->|~| B`). `A <-- B`, `A <-.- B` and
`A <== B` have one at the start only: the line still runs from the first block to
the second, so the blocks keep the order they are written in. Labels work as on
other links, either between bars or between the dashes (`A <-- text --> B`).
