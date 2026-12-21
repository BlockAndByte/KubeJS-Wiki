---
title: "Count the original crafting slots"
topic_id: core.server.recipe-original-grid
kind: reference
folders:
  - server_scripts
---

In `event.forEachRecipe`, `r` is the recipe passed to the callback. For the vanilla diamond pickaxe, `r.getOriginalRecipeIngredients().size()` returned nine. The grid has three diamonds and two sticks. The four empty positions also count toward the list size.

`r.getOriginalRecipeResult().id` identified the original output. Calling `r.group('tools')` changed `r.hasChanged()` from false to true. The loaded recipe then reported `tools` as its group.
