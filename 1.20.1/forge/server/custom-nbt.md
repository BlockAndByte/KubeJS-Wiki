---
title: "Filter an ingredient by NBT"
topic_id: core.server.custom-nbt
kind: reference
folders:
  - server_scripts
---

Use `Ingredient.customNBT('minecraft:stick', nbt => nbt.grade === 1)`. The predicate accepted grade one and rejected an untagged stick, grade two and coal with the right grade.
