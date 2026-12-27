---
title: "Add a shapeless recipe"
topic_id: core.recipes.add-shapeless
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-shapeless.example1
---

Save this in `kubejs/server_scripts/add-shapeless.js`. Start the server.

## Syntax

`event.shapeless(output, ingredients).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:flint_and_steel'` | The item or stack produced by the recipe. |
| `ingredients` | `['minecraft:iron_ingot','minecraft:flint']` | The ingredients to consume. Their order in the grid does not matter. |
| `id` | `'kubejs:steel'` | Sets the recipe identifier. |

`.id('kubejs:steel')` — Sets the recipe ID.

## Example

```javascript
// Replace the original flint and steel recipe.
ServerEvents.recipes(event => {
	// Remove its vanilla ID.
	event.remove({ id: 'minecraft:flint_and_steel' })
	// Give the result first and the unordered ingredients second.
	event.shapeless('minecraft:flint_and_steel', ['minecraft:iron_ingot','minecraft:flint']).id('kubejs:steel')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:steel')` to `.group('garden').id('kubejs:steel')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs.

## What it does

Place one iron ingot and one flint in any two slots. Both tested arrangements produced flint and steel after a reload. Coal in place of iron gave no output.
