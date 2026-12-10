---
title: "Frames and comments"
description: "Dashed frames around groups of blocks with subgraph, and comments attached to a block or a frame."
group: "Reference"
order: 7
---

# Frames and comments

A frame is a dashed outline around blocks: `subgraph id ["Title"] ... end`. When a frame needs only a title, `subgraph "Title"` is enough, but then it has no identifier and no comment can be tied to it. Frames nest, a frame holds at least one block, and a block belongs to the frame it is first named in.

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
| `subgraph "Title" ... end` | The same, with no identifier |
| `N[*"text"*] -.- A` | Comment on a block |
| `N[*"text"*] -.- S` | Comment on a frame |
