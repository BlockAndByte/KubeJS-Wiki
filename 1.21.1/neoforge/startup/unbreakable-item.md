---
title: "Mark an existing item as unbreakable"
topic_id: core.startup.unbreakable-item
kind: reference
folders:
  - startup_scripts
---

In a startup script, select the existing item with `event.modify` inside `ItemEvents.modification`. Use one of these methods on the item passed to the modification callback.

## Syntax

`item.setUnbreakable()`

On the wooden hoe the unbreakable tooltip flag was `false`.

`item.setUnbreakableWithTooltip()`

On the stone hoe the flag was `true`.

Both methods added the `minecraft:unbreakable` component. The flag controls the unbreakable line independently of other tooltip details.
