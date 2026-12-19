---
title: "Link a chest slot to an inventory"
topic_id: core.server.chest-slot-backing
kind: reference
folders:
  - server_scripts
---

Assign `slot.inventory` and set `slot.inventorySlot` to a zero-based index. With index 9, writes reached the tenth inventory slot and later inventory changes appeared in the menu. Resetting the index to `-1` exposed the original standalone item again.
