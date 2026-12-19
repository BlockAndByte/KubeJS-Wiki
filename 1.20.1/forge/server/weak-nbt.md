---
title: "Match part of a stack tag"
topic_id: core.server.weak-nbt
kind: reference
folders:
  - server_scripts
---

The partial ingredient accepted a copied stick with the requested grade and a stack with an extra field. It rejected another grade.

## Issues

The ingredient from `raw.weakNBT()` rejected the original stick tagged with `{grade: 1}` but accepted `raw.copy()`. The two stacks passed `isNBTEqual`. In this case, testing the copied stack avoids the mismatch. The same behavior occurred with `IngredientHelper.weakNBT()`. Equal double tags on the original ordered compound and the copied compound gave different results. Passing the matching SNBT string also worked.
