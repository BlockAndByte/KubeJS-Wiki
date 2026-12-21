---
title: "Check a loaded recipe for an ingredient"
topic_id: core.server.loaded-recipe-match
kind: reference
folders:
  - server_scripts
---

In `ServerEvents.afterRecipes`, use `event.forEachRecipe(filter, callback)` to inspect recipes. The filter selects the recipes. The callback receives one loaded recipe holder at a time.

## What it does

On the loaded diamond pickaxe recipe, `hasInput` matched a diamond and rejected a gold ingot. `hasOutput` matched a diamond pickaxe and rejected a diamond hoe. Both checks take a recipe match context followed by the match condition.

Use `ServerEvents.recipes` for edits. On the loaded holder, `replaceInput` and `replaceOutput` returned `false`. The original ingredients, result and group remained unchanged.
