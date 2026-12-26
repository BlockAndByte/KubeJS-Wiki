---
title: List fields used for unique recipe IDs
topic_id: core.server.recipe-shape-unique
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-unique.example
section: Server scripts
related:
  - core.server.recipe-schema-required
  - core.server.recipe-schema-key
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`source.uniqueIds().toArray().map(callback).join(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `k => { … }` | Converts each element to the value returned by this function. |
| `value` | `', '` | Separator between adjacent entries. |

`source.uniqueIds()` reads the selected ID keys without changing them.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the schema attached to the glass recipe.
	const source = recipe.schema
	console.info(
		'recipe-shape-unique ' +
			source
				.uniqueIds()
				.toArray()
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The smelting schema uses the result field for its unique IDs.
