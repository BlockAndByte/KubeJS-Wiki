---
title: "List block IDs in a tag"
topic_id: core.server.block-tag-ids
kind: reference
folders:
  - server_scripts
---

The result of `Block.getTaggedIds('minecraft:logs')` included the resource location for oak logs and excluded oak planks. To look up a string ID across registered block types, use `Block.getTypeList()`.
