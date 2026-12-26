---
title: "Count matching recipes"
topic_id: core.server.count-recipes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.count-recipes.example1
---

Save this in `kubejs/server_scripts/count-recipes.js`. Start the server.

Run this example before replacing the vanilla recipe ID. The [shaped recipe example](add-shaped.md) changes that ID.

## Syntax

`event.countRecipes(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:diamond_hoe', output: 'minecraft:diamond_hoe' }` | Limits which entries the call affects. |

Inside `ServerEvents.afterRecipes`, the `id` field selects a recipe and `output` checks what it makes. Both conditions must match.

## Example

```javascript
// Count recipes that match both the ID and the output after loading.
ServerEvents.afterRecipes(event => {
	// Match the vanilla diamond hoe recipe.
	const count = event.countRecipes({
		id: 'minecraft:diamond_hoe',
		output: 'minecraft:diamond_hoe'
	})
	console.info('Matching recipes ' + count)
})
```

## What it does

With the vanilla recipe installed, the server logs `Matching recipes 1`. A missing recipe ID returned zero.

## Issues

> Calling `event.remove()` for the wooden hoe in `ServerEvents.afterRecipes` raised `UnsupportedOperationException` while removing from an immutable map. The recipe remained available. A missing ID returned zero. Remove recipes during `ServerEvents.recipes` instead.
