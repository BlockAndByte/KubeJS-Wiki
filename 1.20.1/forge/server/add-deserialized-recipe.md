---
title: "Add a deserialized shaped recipe"
topic_id: core.server.add-deserialized-recipe
kind: reference
folders:
  - server_scripts
---

The shaped schema from the startup registry read the vanilla diamond hoe pattern. After `recipe.afterLoaded()`, `event.addRecipe(recipe, true)` returned that recipe. Assigning the original ID restored the two-column, three-row recipe with diamonds across the top and sticks down the right.
