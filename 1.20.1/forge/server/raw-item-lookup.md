---
title: "Resolve a raw item"
topic_id: core.server.raw-item-lookup
kind: reference
folders:
  - server_scripts
---

`ItemStackJS.getRawItem(null, "minecraft:diamond_hoe")` returned the item behind a diamond hoe stack. Supplying that item directly preserved it. An empty string resolved to air.
