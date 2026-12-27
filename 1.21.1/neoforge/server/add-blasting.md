---
title: "Add a blasting recipe"
topic_id: core.recipes.add-blasting
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-blasting.example1
---

Save this in `kubejs/server_scripts/add-blasting.js`. Restart Minecraft and open a world.

## Syntax

`event.blasting(output, input, experience, ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:iron_ingot'` | The resulting stack. |
| `input` | `'minecraft:raw_iron'` | The ingredient to process. |
| `experience` | `0.7` | Experience value stored on the recipe. |
| `ticks` | `100` | The cooking time in ticks. |
| `id` | `'kubejs:sample_blasting'` | Sets the recipe identifier. |

## Example

```javascript
// Add a blasting recipe when recipes load.
ServerEvents.recipes(event => {
	// Give the output, raw input, experience and cooking time in ticks.
	event.blasting('minecraft:iron_ingot', 'minecraft:raw_iron', 0.7, 100).id('kubejs:sample_blasting')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:sample_blasting')` to `.group('garden').category('misc').id('kubejs:sample_blasting')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the miscellaneous category.

## What it does

The new recipe produces an iron ingot. Its ID is `kubejs:sample_blasting`. The vanilla recipe stays available.
