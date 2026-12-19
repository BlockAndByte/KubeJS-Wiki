---
title: "Filter a crafting action by slot and item"
topic_id: core.server.ingredient-action-filter
kind: reference
folders:
  - server_scripts
---

The Java helper `IngredientActionFilter.filterOf({index: 2, item: "minecraft:stick"})` requires both a stick and slot 2. A number alone checks the slot and an item ID alone checks the item.

## Issues

Passing an existing filter to `copyFrom` cleared both restrictions. Pass the original plain object to preserve them.
