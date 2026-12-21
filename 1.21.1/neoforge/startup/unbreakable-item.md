---
title: "Mark an existing item as unbreakable"
topic_id: core.startup.unbreakable-item
kind: reference
folders:
  - startup_scripts
---

In a startup script, select the existing item with `event.modify` inside `ItemEvents.modification`. Use one of these methods on the item passed to the modification callback.

## Syntax

| Method | Item checked | Unbreakable tooltip flag |
| --- | --- | --- |
| `item.setUnbreakable()` | `minecraft:wooden_hoe` | `false` |
| `item.setUnbreakableWithTooltip()` | `minecraft:stone_hoe` | `true` |

Both methods added the `minecraft:unbreakable` component. The flag controls the unbreakable line independently of other tooltip details.
