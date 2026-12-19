---
title: "Look up an item by ID"
topic_id: core.server.item-registry-lookup
kind: reference
folders:
  - server_scripts
---

Item.getItem('stick') and Item.getItem('minecraft:diamond') returned the same items as the corresponding stacks. Item.getId on the stick returned minecraft:stick. The Item binding does not expose getRawItem.
