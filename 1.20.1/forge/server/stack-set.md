---
title: "Collect distinct item stacks"
topic_id: core.server.stack-set
kind: reference
folders:
  - server_scripts
---

Create an `ItemStackSet` with `Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackSet')` and a constructor call. Adding one stick and four identical sticks kept the first count. A stick with different NBT created another entry. Empty stacks were ignored.
