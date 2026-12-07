---
"@nykon/rhumb": patch
"@nykon/rhumb-cli": patch
---

Fix a line without an arrowhead (`---`, `-.-`, `===`) cutting a line with one
where both enter the same block. The line with the arrowhead now runs on whole
into the block, and the line without one is brought onto its track, so no step
is left where they meet.
