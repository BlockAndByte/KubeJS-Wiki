---
title: "Normalize a recipe ID"
topic_id: core.startup.schema-normalize-id
kind: reference
folders:
  - startup_scripts
---

Load `dev.latvian.mods.kubejs.recipe.schema.RecipeSchema` with `Java.loadClass()`. Its `normalizeId()` stripped the `minecraft:` and `kubejs:` prefixes and left `example:sky` intact.
