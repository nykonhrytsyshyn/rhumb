---
title: "Text rules"
description: "How to write the text of a block: double quotes, line breaks, identifiers, comments and characters that need care."
group: "Getting started"
order: 2
---

# Text rules

- Start with flowchart (or graph) and a direction: TD, TB, BT, LR or RL.
- One statement per line, or several on a line separated by ;.
- Everything after `%%` on a line is a comment.
- An identifier is letters, digits and _ with no spaces; a hyphen may stand between two of them: step_1, step-1.
- Write a block's form once; later mention only its identifier.

Always put the text in double quotes: `A["text"]`. Without quotes the text ends at the first closing bracket, so `a[i]` or `f(x)` would break it. To put a double quote inside the text, write it as `\"` or `#quot;`; `'` or `« »` read easier.

```rhumb
flowchart TD
  a[/"Input<br/>a[i]"/] --> b["x; y %% z"]
  b --> c{"a < b?"}
```

Break a line inside the quotes with `<br/>`.

Several blocks that take the same line are joined with `&`: `A --> B & C` is two lines and `A & B --> C` is two lines too.

```rhumb
flowchart TD
  fork[=] --> t1["Say \"hi\""] & t2["Task 2"]
  t1 & t2 --> join[=]
```
