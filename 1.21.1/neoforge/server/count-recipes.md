---
title: "Count recipes after loading"
topic_id: core.server.count-recipes
kind: reference
folders:
  - server_scripts
---

In `ServerEvents.afterRecipes`, use `event.countRecipes(filter)` to see how many loaded recipes match the filter. For example, `event.countRecipes({ id: 'minecraft:diamond_hoe' })` checks one recipe ID.

## What it does

The count was `1` before [removing the recipe](remove-after-loading.md) and `0` immediately afterward in the same handler.
