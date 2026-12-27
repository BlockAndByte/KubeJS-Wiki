---
title: "Add a smelting recipe"
topic_id: core.recipes.add-smelting
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-smelting.example1
---

Save this in `kubejs/server_scripts/add-smelting.js`. Restart Minecraft and open a world.

## Syntax

`event.smelting(output, input, experience, ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:iron_ingot'` | The resulting stack. |
| `input` | `'minecraft:raw_iron'` | The ingredient to process. |
| `experience` | `0.7` | Experience value stored on the recipe. |
| `ticks` | `200` | The cooking time in ticks. |
| `id` | `'kubejs:sample_smelting'` | Sets the recipe identifier. |

## Example

```javascript
// Add a smelting recipe when recipes load.
ServerEvents.recipes(event => {
	// Give the output, raw input, experience and cooking time in ticks.
	event.smelting('minecraft:iron_ingot', 'minecraft:raw_iron', 0.7, 200).id('kubejs:sample_smelting')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:sample_smelting')` to `.group('garden').category('misc').id('kubejs:sample_smelting')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the miscellaneous category.

## What it does

The new recipe produces an iron ingot. Its ID is `kubejs:sample_smelting`. The vanilla recipe stays available.
