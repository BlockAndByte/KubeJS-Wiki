---
title: "Capture and restore a player inventory"
topic_id: core.server.capture-inventory
kind: reference
folders:
  - server_scripts
---

**Capturing an inventory empties the player’s main slots.** Use `player.captureInventory(true)` when you want KubeJS to restore them automatically. The returned container holds copies of the original stacks.

Without an open menu, the original stacks had returned by the next check. With a custom chest open they stayed out of the player inventory until `player.closeMenu()`. The original five sticks and three coal returned to slots 2 and 35 even after the captured copy was changed.

Passing `false` returned the captured stacks without scheduling automatic restoration. Use this form only if your script handles the contents.
