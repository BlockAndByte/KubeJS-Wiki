---
title: "Check a filter before removing recipes"
topic_id: core.recipes.custom-filter
kind: reference
folders:
  - server_scripts
---

Use an explicit ID and check the count before removing a recipe. The object `{id:'minecraft:diamond_chestplate'}` matched exactly one recipe. The wildcard `'*'` counted all recipes and `'-'` counted none.

## Issues

Do not pass the result of `event.customFilter(...)` to removal or replacement calls on this build. Both a predicate returning false and a predicate selecting only the diamond chestplate matched every recipe in `countRecipes`.
