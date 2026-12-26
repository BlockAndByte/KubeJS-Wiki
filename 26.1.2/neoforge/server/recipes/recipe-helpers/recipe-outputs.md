---
title: Inspect output component values
topic_id: core.server.recipe-outputs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-outputs.example
section: Server scripts
related:
  - core.server.recipe-path
  - core.server.recipe-inputs
  - core.server.recipe-output-names
  - core.server.recipe-serializer
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.outputValues().map(callback).join(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `v => { … }` | Converts each element to the value returned by this function. |
| `value` | `', '` | Separator between adjacent entries. |

`recipe.outputValues()` lists output entries. Read `v.value` for each actual value.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-outputs ' +
			recipe
				.outputValues()
				.map(v => v.value.toString())
				.join(', ')
	)
})
```

## What it does

The two output values are one glass and `0.1` experience.
