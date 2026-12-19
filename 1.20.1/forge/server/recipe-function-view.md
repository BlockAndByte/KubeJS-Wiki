---
title: "Distinguish a recipe function from its schema"
topic_id: core.server.recipe-function-view
kind: reference
folders:
  - server_scripts
---

`event.getRecipeFunction("minecraft:crafting_shaped")` produced a callable function. Its `idString` and `schemaType` fields were undefined. The shaped diamond pickaxe returned by `event.shaped()` exposed a `result` function and reported `kubejs:shaped` from `getType()`. The loaded recipe retained its three rows, three columns and diamond pickaxe output.
