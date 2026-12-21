---
title: Read field roles
topic_id: core.server.recipe-roles
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-roles.example
section: Server scripts
related:
  - core.server.recipe-input-index
  - core.server.recipe-shape-key-role
  - core.server.recipe-shape-type
  - core.server.register-a-recipe-schema
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`key.role.name()` reads the field’s role. Result and experience are outputs, ingredient and cooking time are inputs, and category is classified separately.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-roles ' +
			recipe
				.schema
				.keys.toArray()
				.map(k => k.role.name())
				.join(', ')
	)
})
```

## What it does

The five fields, in schema order, have roles `OUTPUT`, `INPUT`, `OUTPUT`, `INPUT` and `OTHER`. The category is the last field.
