---
title: "Change drops when a block breaks"
topic_id: core.server.edit-block-drops
kind: reference
folders:
  - server_scripts
---

In `BlockEvents.drops`, check `event.block.id` before changing any drops. In the stone test, `event.containsItem('minecraft:cobblestone')` was true when a player used a diamond pickaxe.

`event.removeItem('minecraft:cobblestone')` removed that drop. `event.addItem(Item.of('minecraft:diamond'))` added a diamond, and the world contained exactly one dropped diamond after the break. `event.setXp(3)` changed the event’s experience value to three.
