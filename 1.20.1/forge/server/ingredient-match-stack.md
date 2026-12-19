---
title: "Check a stack against an ingredient match"
topic_id: core.server.ingredient-match-stack
kind: reference
folders:
  - server_scripts
---

For a Java `IngredientMatch` containing oak and birch planks, `match['contains(net.minecraft.world.item.ItemStack)'](stack)` accepted oak planks and rejected stone. The ingredient overload matched the planks tag and rejected the logs tag.

## Issues

`match.contains(stack)` raised an ambiguous method error. Specify the parameter type when using this Java helper.
