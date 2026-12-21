---
title: "Match items from a populated creative tab"
topic_id: core.server.creative-ingredient-matching
kind: reference
folders:
  - server_scripts
---

The `CreativeTabIngredient` for `minecraft:tools_and_utilities` matched a diamond hoe and rejected dirt after the creative tab contents were built. Its stack list and item IDs included the hoe. Check that the tab has contents before treating an empty result as evidence that an item is missing.
