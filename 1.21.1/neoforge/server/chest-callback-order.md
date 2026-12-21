---
title: "Avoid duplicate chest notifications"
topic_id: core.server.chest-callback-order
kind: reference
folders:
  - server_scripts
---

A chest can trigger both the inventory and chest callbacks. If you only want to react to chests, use the chest callback alone.

| Action | First callback | Second callback |
| --- | --- | --- |
| Open | `PlayerEvents.inventoryOpened` | `PlayerEvents.chestOpened` |
| Close | `PlayerEvents.inventoryClosed` | `PlayerEvents.chestClosed` |

This order was observed when passing NeoForge open and close events for a one-row chest menu to KubeJS. Other menu types may behave differently.
