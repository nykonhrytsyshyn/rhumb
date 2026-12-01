---
title: "Frames and comments"
description: "A frame is a dashed outline around blocks: subgraph id [\"Title\"] ... end. The identifier is required, frames nest, a frame holds at least one block, and a block belongs to the frame it is first named "
group: "Reference"
order: 7
---

# Frames and comments

A frame is a dashed outline around blocks: `subgraph id ["Title"] ... end`. The identifier is required, frames nest, a frame holds at least one block, and a block belongs to the frame it is first named in.

A comment is tied to a block or a frame with a dashed link, exactly one per comment, and stands beside it. It takes no label.

```rhumb
flowchart TD
  a["Step 1"] --> check
  subgraph part ["Check"]
    check{"Valid?"} -->|No| fix["Correct"]
    fix --> check
  end
  check -->|Yes| done(["End"])
  note[*"Runs once"*] -.- part
```

| Write | Meaning |
| --- | --- |
| `subgraph S ["Title"] ... end` | Dashed frame around blocks |
| `N[*"text"*] -.- A` | Comment on a block |
| `N[*"text"*] -.- S` | Comment on a frame |
