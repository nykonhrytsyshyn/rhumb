---
"@nykon/rhumb": patch
"@nykon/rhumb-cli": patch
---

Fix a loop line cutting the main flow where lines merge. When several lines that
return to an earlier block shared a path before entering it, one of them could
run on whole while the straight forward line into the same block stopped short
with a stray arrowhead. The forward line now stays whole and the returning lines
join it with their own arrowheads.
