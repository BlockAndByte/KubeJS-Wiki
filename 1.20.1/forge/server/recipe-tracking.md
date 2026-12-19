---
title: "Compare original and newly added recipes"
topic_id: core.server.recipe-tracking
kind: reference
folders:
  - server_scripts
---

After removing the birch planks recipe and adding a replacement with the same ID, `originalRecipes` still contained the original ID. The `addedRecipes` collection grew by one and the replacement reported both `newRecipe` and `changed`. The final result was four birch planks.
