---
title: "Parallel actions, transfers and sheets"
description: "Parallel actions with two bars, transfers of control, and breaking a line between sheets with connectors."
group: "Reference"
order: 8
---

# Parallel actions, transfers and sheets

One bar `[=]` splits the flow, another joins it. Use two bars, never one for both.

```rhumb
flowchart TD
  go(["Start"]) --> fork[=]
  fork --> b["Step 1"]
  fork --> c["Step 2"]
  b --> join[=]
  c --> join
  join --> done(["End"])
```

A transfer of control is one letter; its meaning goes in legend and is listed under the diagram. One letter cannot stand for two meanings.

A break in a line between sheets is two connectors with the same text and different identifiers. A stripe (ref) marks a block that is drawn in detail on another sheet.

```rhumb
flowchart TD
  a["Step 1"] --> out1(("A"))
  in1(("A")) --> b["Step 2"]
```
