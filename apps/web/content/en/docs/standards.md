---
title: "Standards"
description: "A standard is a JSON profile with block sizes, line widths, fonts and branch sides. Use GOST 19.701-90, ISO 5807 or make your own."
group: "The editor"
order: 10
---

# Standards

A standard is a JSON profile: block sizes, line widths, fonts, the sides on which a decision's branches leave, the arrowhead and more. Pick one on the **Config** tab and the diagram is redrawn at once; the text of the diagram does not change.

## Built-in standards

Rhumb ships two profiles: **GOST 19.701-90** (ESPD) and **ISO 5807**. They are read-only.

## Your own standard

1. On the Config tab choose **Create a custom standard** and pick the standard to start from.
2. Change the values: grid step, spacing, line widths, arrows, fonts, block sizes, branch sides. Changes are drawn right away.
3. Press **Save** to keep them after a reload.

You can duplicate, rename and delete custom standards. When you delete one that saved diagrams use, you choose the standard they move to. A custom standard can also be downloaded as JSON and loaded again with **Load profile**, so a team can share one file.

## Fonts

GOST drawings use a drawing typeface. Pick one the site ships with (OpenGost Type A or B) or type any font installed on your device. An exported SVG carries the fonts it uses, so it looks the same everywhere.
