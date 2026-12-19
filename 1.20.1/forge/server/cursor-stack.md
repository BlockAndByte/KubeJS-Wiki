---
title: "Set the item on the cursor"
topic_id: core.server.cursor-stack
kind: reference
folders:
  - server_scripts
---

With the player's own inventory menu active, assigning three sticks to `player.mouseItem` and calling `player.sendInventoryUpdate()` showed the same stack on the client. Assigning `Item.empty` cleared the cursor.
