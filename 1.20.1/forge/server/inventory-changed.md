---
title: "Read inventory changes"
topic_id: core.server.inventory-changed
kind: reference
folders:
  - server_scripts
---

Taking a crafting result and collecting a furnace result both delivered the matching `event.item.id` with `event.slot` equal to -1. Check the slot before using it as an inventory index.
