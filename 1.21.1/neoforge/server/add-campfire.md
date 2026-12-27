---
title: "Add a campfire recipe"
topic_id: core.recipes.add-campfire
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-campfire.example1
---

Save this in `kubejs/server_scripts/add-campfire.js`. Restart Minecraft and open a world.

## Syntax

`event.campfireCooking(output, input, experience, ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:cooked_cod'` | The resulting stack. |
| `input` | `'minecraft:cod'` | The ingredient to process. |
| `experience` | `0.35` | Experience value stored on the recipe. |
| `ticks` | `600` | The cooking time in ticks. |
| `id` | `'kubejs:sample_campfire'` | Sets the recipe identifier. |

## Example

```javascript
// Add a campfire recipe when recipes load.
ServerEvents.recipes(event => {
	// Give the cooked output, raw input, experience and cooking time in ticks.
	event.campfireCooking('minecraft:cooked_cod', 'minecraft:cod', 0.35, 600).id('kubejs:sample_campfire')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:sample_campfire')` to `.group('garden').category('food').id('kubejs:sample_campfire')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs. The recipe uses the food category.

## What it does

The new recipe produces cooked cod. Its ID is `kubejs:sample_campfire`. The vanilla recipe stays available. The fourth argument matters. In a separate baked-potato check, omitting it gave 100 ticks with or without an experience value. Passing 600 ticks matched the vanilla baked-potato recipe.
