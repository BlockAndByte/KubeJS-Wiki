---
title: "Set lore on an existing item"
topic_id: core.startup.item-lore
kind: reference
folders:
  - startup_scripts
---

Use `item.setLore(lines)` or `item.setLore(lines, styledLines)` in an `ItemEvents.modification` callback. The first form stored a line of text on a stick. The second form supplied a separate styled list on coal.

## Syntax

| Argument | Value in the two-list example | Purpose |
| --- | --- | --- |
| `lines` | `['Dark']` | The list of base text components. |
| `styledLines` | `['Blue']` | The separate list of styled components. |

The first entry in the stored styled list contained the word Blue. A color name in the text does not set its formatting.
