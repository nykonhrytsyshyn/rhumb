---
title: "Text rules"
description: "Always put the text in double quotes: A[\"text\"]. Without quotes the text ends at the first closing bracket, so a[i] or `f(x)` would break it. A double quote cannot be used inside the text; use ' or « » "
group: "Getting started"
order: 2
---

# Text rules

- Start with flowchart (or graph) and a direction: TD, TB, BT, LR or RL.
- One statement per line, or several on a line separated by ;.
- Everything after `%%` on a line is a comment.
- An identifier is letters, digits and _ with no spaces or hyphens: step_1.
- Write a block's form once; later mention only its identifier.

Always put the text in double quotes: `A["text"]`. Without quotes the text ends at the first closing bracket, so `a[i]` or `f(x)` would break it. A double quote cannot be used inside the text; use `'` or `« »` instead.

```rhumb
flowchart TD
  a[/"Input<br/>a[i]"/] --> b["x; y %% z"]
  b --> c{"a < b?"}
```

Break a line inside the quotes with `<br/>`.
