---
title: "Add a shapeless recipe"
topic_id: core.recipes.add-shapeless
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-shapeless.example1
---

Save this in `kubejs/server_scripts/add-shapeless.js`. Restart Minecraft and open a world.

## Syntax

`event.shapeless(output, ingredients).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:flint_and_steel'` | The item produced. |
| `ingredients` | `['minecraft:flint', 'minecraft:iron_ingot']` | One flint and one iron ingot in any order. |
| `id` | `'kubejs:sample_shapeless'` | Sets the recipe identifier. |

## Example

```javascript
// Add a shapeless recipe when recipes load.
ServerEvents.recipes(event => {
	// Output item, then the two ingredients in any order.
	event.shapeless('minecraft:flint_and_steel', ['minecraft:flint', 'minecraft:iron_ingot']).id('kubejs:sample_shapeless')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:sample_shapeless')` to `.group('garden').id('kubejs:sample_shapeless')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs.

## What it does

The new recipe produces flint and steel. Its ID is `kubejs:sample_shapeless`. The vanilla recipe stays available.
