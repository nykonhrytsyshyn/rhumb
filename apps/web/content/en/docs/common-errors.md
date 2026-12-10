---
title: "Common errors"
description: "The usual error messages, what each means and how to fix it. A message starts with the line to change."
group: "Help"
order: 9
---

# Common errors

An error message starts with the line to fix. These are the usual ones.

| Message | Meaning |
| --- | --- |
| `"style" is not supported yet` | Remove classDef, class, style, linkStyle and click. Rhumb has no styling. |
| `"direction" is not supported` | A frame follows the direction of the whole diagram. Remove the line, or change the direction in the first line. |
| `Expected a link such as -->` | Something between two blocks is not a line: look for an unquoted bracket in the text, a hyphen at the end of an identifier, or a label with a space on one side only. |
| `An invisible link ("~~~") is not supported` | Remove the line; every link in Rhumb is drawn. |
| `Edge identifiers such as "e1@-->" are not supported` | Write the link without its name. |
| `Expected a node identifier` | A block is missing: after `&` or a line there has to be a block. |
| `Expected "]" after quoted text` | There is a bare double quote inside the text. Write it as `\"` or use ' or « » instead. |
| `Unknown shape "..."` | Use one of the shape names; see Blocks by name and properties. |
| `Missing "end" for the subgraph "..."` | Close every subgraph with end. |
| `The frame "..." holds no blocks` | Put at least one block in the frame. |
| `The comment "..." is not linked to a block or a frame` | Tie every comment to exactly one block or frame with `-.-`. |
| `The loop "..." has no end to match` | Every loop start needs an end with the same name. |
| `Diagram type "..." is not supported yet` | Rhumb draws flowcharts only; start with flowchart. |
