---
title: "Check a recipe function for createRecipe"
topic_id: core.server.recipe-type-exposure
kind: reference
folders:
  - server_scripts
---

The function returned by event.getRecipeFunction for minecraft:crafting_shapeless did not expose createRecipe as a JavaScript method. This check left the vanilla birch planks recipe intact.
