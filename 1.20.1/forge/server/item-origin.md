---
title: "Identify an item's builder"
topic_id: core.server.item-origin
kind: reference
folders:
  - server_scripts
---

The custom bead had an item builder and the vanilla stick returned null from `getItemBuilder()`. The legacy `getCreativeTab()` returned the item namespace in each case, minecraft for the stick and kubejs for the bead.
