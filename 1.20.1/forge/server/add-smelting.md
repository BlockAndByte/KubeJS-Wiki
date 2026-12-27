---
title: "Smelt raw iron"
topic_id: core.recipes.add-smelting
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-smelting.example1
---

Save this in `kubejs/server_scripts/add-smelting.js`. Start the server.

## Syntax

`event.smelting(output, input).xp(xp).cookingTime(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:iron_ingot'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:raw_iron'` | The ingredient to process. |
| `xp` | `0.7` | Experience awarded by the recipe. |
| `ticks` | `200` | Number of ticks needed to finish cooking. |
| `id` | `'kubejs:iron'` | Sets the recipe identifier. |

`.xp(0.7)` sets the stored experience value. `.cookingTime(200)` sets the duration in ticks. `.id('kubejs:iron')` names the added recipe.

## Example

```javascript
// Register a furnace recipe.
ServerEvents.recipes(event => {
	// Give the result and input, then set experience, cooking ticks and recipe ID.
	event.smelting('minecraft:iron_ingot', 'minecraft:raw_iron').xp(0.7).cookingTime(200).id('kubejs:iron')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:iron')` to `.group('garden').id('kubejs:iron')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs.

## What it does

This script adds a recipe under a new ID and leaves the vanilla recipe in place. Raw iron matched and produced an iron ingot. The recipe stores 0.7 XP and 200 ticks. Dirt did not match.
