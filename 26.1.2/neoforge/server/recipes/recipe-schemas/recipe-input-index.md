---
title: Read input field positions
topic_id: core.server.recipe-input-index
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-input-index.example
section: Server scripts
related:
  - core.server.recipe-roles
  - core.server.register-a-recipe-schema
  - core.server.recipe-shape-key-role
  - core.server.recipe-shape-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.inputValues()` gives input values. Each `index` refers to the full schema, including outputs.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-input-index ' +
			recipe
				.inputValues()
				.map(v => v.index)
				.join(', ')
	)
})
```

## What it does

The ingredient and cooking time occupy zero-based schema positions 1 and 3.
