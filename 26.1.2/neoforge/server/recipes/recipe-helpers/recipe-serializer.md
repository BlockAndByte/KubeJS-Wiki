---
title: Look up the recipe serializer
topic_id: core.server.recipe-serializer
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-serializer.example
section: Server scripts
related:
  - core.server.guide-matches-key
  - core.server.recipe-output-names
  - core.server.recipe-outputs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`recipe.serializer` identifies the serializer object. The example compares it with the registry entry.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-serializer ' +
			(recipe.serializer ===
				Registry.of('minecraft:recipe_serializer').get('minecraft:smelting'))
	)
})
```

## What it does

Compares the recipe’s serializer with the smelting entry in the registry. Both refer to the same object.
