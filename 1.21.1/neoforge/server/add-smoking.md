---
title: "Add a smoking recipe"
topic_id: core.recipes.add-smoking
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-smoking.example1
---

Save this in `kubejs/server_scripts/add-smoking.js`. Restart Minecraft and open a world.

## Syntax

`event.smoking(output, input, experience, ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:cooked_beef'` | The resulting stack. |
| `input` | `'minecraft:beef'` | The ingredient to process. |
| `experience` | `0.35` | Experience value stored on the recipe. |
| `ticks` | `100` | The cooking time in ticks. |
| `id` | `'kubejs:sample_smoking'` | Sets the recipe identifier. |

## Example

```javascript
// Add a smoking recipe when recipes load.
ServerEvents.recipes(event => {
	// Give the cooked output, raw input, experience and cooking time in ticks.
	event.smoking('minecraft:cooked_beef', 'minecraft:beef', 0.35, 100).id('kubejs:sample_smoking')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:sample_smoking')` to `.group('garden').category('food').id('kubejs:sample_smoking')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the food category.

## What it does

The new recipe produces cooked beef. Its ID is `kubejs:sample_smoking`. The vanilla recipe stays available.
