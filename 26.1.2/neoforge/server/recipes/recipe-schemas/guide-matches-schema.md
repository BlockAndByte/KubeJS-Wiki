---
title: Check that a recipe schema has keys
topic_id: core.server.guide-matches-schema
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-schema.example
section: Server scripts
related:
  - core.server.recipe-schema-visibility
  - core.server.recipe-schema-generated
  - core.server.recipe-schema-optional
  - core.server.recipe-schema-inputs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`recipe.schema.keys.size()`

Counts the fields available on the recipe schema.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Check that a recipe schema has keys (schema) = ' + (recipe.schema != null))
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Check that a recipe schema has keys (keys) = ' + (recipe.schema.keys.size() > 0)
	)
})
```

## What it does

The vanilla glass recipe exposes a schema and the schema has at least one key.
