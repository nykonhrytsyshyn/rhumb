---
title: "Decisions and loops"
description: "Label every branch of a decision, Yes and No for two exits, one value per exit for more. The profile decides which side each one leaves from; unlabeled branches use the free sides in order. Where the "
group: "Reference"
order: 6
---

# Decisions and loops

Label every branch of a decision, Yes and No for two exits, one value per exit for more. The profile decides which side each one leaves from; unlabeled branches use the free sides in order. Where the profile leaves the side open, a branch that goes back to a preparation block leaves on the side that block takes returning lines on.

When the flow comes back to a preparation block, the line into the repeated section leaves from the bottom, returning lines enter one side corner and the other lines leave from the opposite one. Write the line into the body first, then the exit.

```rhumb
flowchart TD
  start(["Start"]) --> read[/"Input N"/]
  read --> fill{{"i = 0 .. N - 1"}}
  fill --> item[/"Input a[i]"/]
  item --> fill
  fill --> out[/"Output a"/]
  out --> stop(["End"])
```

Loop limits are another way to draw a loop. The name before the colon joins the start to its end, so nested loops need different names. Pick one style per diagram.

```rhumb
flowchart TD
  outer{^"i: i = 1..N"^} --> inner{^"j: j = 1..i"^}
  inner --> act["a[i][j] = i * j"]
  act --> innerEnd{_"j"_}
  innerEnd --> outerEnd{_"i"_}
```
