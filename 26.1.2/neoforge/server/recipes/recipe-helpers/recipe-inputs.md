---
title: Inspect input component values
topic_id: core.server.recipe-inputs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-inputs.example
section: Server scripts
related:
  - core.server.recipe-path
  - core.server.recipe-outputs
  - core.server.recipe-output-names
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.inputValues().map(callback).join(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `v => { … }` | Converts each element to the value returned by this function. |
| `value` | `', '` | Separator between adjacent entries. |

`recipe.inputValues()` lists input fields. Read `v.key.name` on each entry for its schema name.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-inputs ' +
			recipe
				.inputValues()
				.map(v => v.key.name)
				.join(', ')
	)
})
```

## What it does

The glass recipe has two input fields, `ingredient` and `cookingtime`. Cooking time counts as a field here even though it is not an item.
