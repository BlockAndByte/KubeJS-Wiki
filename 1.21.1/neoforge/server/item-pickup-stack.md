---
title: "Read the stack during pickup"
topic_id: core.server.item-pickup-stack
kind: reference
folders:
  - server_scripts
---

Use `ItemEvents.canPickUp` to inspect the incoming stack. When the player had room for the entire diamond stack, `event.item` contained the diamond before pickup. In `ItemEvents.pickedUp` both `event.item` and `event.itemEntity.item` were empty.

To find the collected diamond, the inventory change callback read the slot from `event.player.containerMenu` using `event.slot`.
