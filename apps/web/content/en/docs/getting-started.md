---
title: "Quick start"
description: "Your first diagram in five steps: the flowchart header, blocks, arrows, labelled branches, then the standard and export."
group: "Getting started"
order: 1
---

# Quick start

A diagram is plain text. Rhumb redraws it as you type; an error message tells you which line to fix.

```rhumb
flowchart TD
  start(["Start"]) --> read[/"Input N"/]
  read --> check{"N > 0?"}
  check -->|Yes| calc["S = N * 2"]
  check -->|No| stop(["End"])
  calc --> out[/"Output S"/]
  out --> stop
```

1. Start with flowchart TD (or LR for a wide diagram).
2. Give every block an identifier and a form, text in quotes: `check{"x > 0?"}`.
3. Join blocks with arrows: `A --> B --> C`.
4. Label the branches of a decision: `A -->|Yes| B`.
5. Pick the standard on the Config tab, then export SVG or PNG with the Actions buttons.
