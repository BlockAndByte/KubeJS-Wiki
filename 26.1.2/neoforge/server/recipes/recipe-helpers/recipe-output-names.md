---
title: List recipe output fields
topic_id: core.server.recipe-output-names
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-output-names.example
section: Server scripts
related:
  - core.server.recipe-outputs
  - core.server.recipe-serializer
  - core.server.recipe-inputs
  - core.server.recipe-path
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.outputValues().map(callback).join(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `v => { … }` | Converts each element to the value returned by this function. |
| `value` | `', '` | Separator between adjacent entries. |

`recipe.outputValues()` lists output entries. Inspect `v.key.name` for each field name.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-output-names ' +
			recipe
				.outputValues()
				.map(v => v.key.name)
				.join(', ')
	)
})
```

## What it does

The two output fields are `result` and `experience`.
