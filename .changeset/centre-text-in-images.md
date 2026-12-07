---
"@nykon/rhumb": patch
"@nykon/rhumb-cli": patch
---

Fix text sitting too high in PNG, JPEG and WebP images drawn in Node.js. The
renderer behind them ignores `dominant-baseline`, so every label was about a
third of the font size above the middle of its block. Images now match the SVG
and the web editor. The SVG output is unchanged.
