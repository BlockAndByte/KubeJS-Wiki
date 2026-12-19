---
title: "Handle a chest closing"
topic_id: core.server.chest-closed
kind: reference
folders:
  - server_scripts
---

Calling `player.closeMenu()` on the server closed the chest. In `PlayerEvents.chestClosed`, `event.inventory.containerSize` still returned 27.
