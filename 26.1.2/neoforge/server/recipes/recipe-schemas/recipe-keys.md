---
title: List recipe schema fields
topic_id: core.server.recipe-keys
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-keys.example
section: Server scripts
related:
  - core.server.recipe-functions
  - core.server.recipe-constructor-fields
  - core.server.recipe-shape-unique
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`recipe.schema.keys` lists the fields in schema order. Read each key’s `name` for the field name.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-keys ' +
			recipe
				.schema
				.keys.toArray()
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The smelting schema lists `result`, `ingredient`, `experience`, `cookingtime` and `category` in that order.
