---
title: "Distinguish a compound from a collection"
topic_id: core.server.nbt-collection
kind: reference
folders:
  - server_scripts
---

`NBT.isTagCompound()` recognized a compound. Calling `NBT.isTagCollection()` returned false for the compound and true for the two-entry collection from `NBT.toTagCollection(['a', 'b'])`.
