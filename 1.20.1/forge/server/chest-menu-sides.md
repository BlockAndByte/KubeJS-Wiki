---
title: "Choose where to listen for chest menus"
topic_id: core.server.chest-menu-sides
kind: reference
folders:
  - server_scripts
---

The same right-click on a chest reached `BlockEvents.rightClicked` on both sides. The client displayed 63 slots. The server received one callback each from `inventoryOpened`, `chestOpened`, `inventoryClosed` and `chestClosed`. The client received none of these four callbacks.
