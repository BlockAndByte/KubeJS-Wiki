---
title: Override a local schema type
topic_id: core.server.recipe-shape-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-type.example
section: Server scripts
related:
  - core.server.recipe-shape-unique
  - core.server.recipe-shape-override
  - core.server.recipe-shape-key-role
  - core.server.register-a-recipe-schema
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`schema.typeOverride(id)` sets the recipe type on the local schema.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the schema attached to the glass recipe.
	const source = recipe.schema
	// Load the RecipeSchema Java class.
	const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
	// Reuse the smelting result key.
	const result = source.getKey('result')
	// Reuse the smelting ingredient key.
	const ingredient = source.getKey('ingredient')
	// Create the schema object used below.
	// Result key, ingredient key.
	const schema = new Schema(result, ingredient)
	schema.typeOverride('minecraft:smelting')
	console.info('recipe-shape-type ' + schema.typeOverride)
})
```

## What it does

The local type override stores `minecraft:smelting`. The example builds a local schema and leaves registered recipes unchanged.
