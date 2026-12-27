---
title: "Blast raw gold"
topic_id: core.recipes.add-blasting
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-blasting.example1
---

Save this in `kubejs/server_scripts/add-blasting.js`. Start the server.

## Syntax

`event.blasting(output, input, experience, ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:gold_ingot'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:raw_gold'` | The ingredient to process. |
| `experience` | `1` | Experience value stored on the recipe. |
| `ticks` | `100` | Processing time in game ticks. |
| `id` | `'kubejs:gold'` | Sets the recipe identifier. |

`.id('kubejs:gold')` — Sets the recipe ID.

## Example

```javascript
// Register a blast furnace recipe.
ServerEvents.recipes(event => {
	// Give the result, input, experience and duration in ticks.
	event.blasting('minecraft:gold_ingot', 'minecraft:raw_gold', 1, 100).id('kubejs:gold')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:gold')` to `.group('garden').id('kubejs:gold')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs.

## What it does

This script adds a recipe under a new ID and leaves the vanilla recipe in place. Raw gold matched and produced one gold ingot. The recipe stores one XP and 100 ticks. Dirt did not match.
