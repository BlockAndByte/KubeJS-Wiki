---
title: "Read a list from a copied compound"
topic_id: core.server.nbt-tag-collection
kind: reference
folders:
  - server_scripts
---

`NBT.toTagCollection(data.get("values"))` preserved the two strings and their order after a compound copy. `NBT.convertType` mapped the compound and list types to `NBT.COMPOUND_TYPE` and `NBT.LIST_TYPE`.
