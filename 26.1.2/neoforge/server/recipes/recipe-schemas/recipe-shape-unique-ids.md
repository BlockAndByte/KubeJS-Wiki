---
title: Choose several ID fields
topic_id: core.server.recipe-shape-unique-ids
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-unique-ids.example
section: Server scripts
related:
  - core.server.recipe-shape-key-excluded
  - core.server.recipe-shape-unique-id
  - core.server.recipe-shape-included
  - core.server.recipe-schema-inputs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`schema.uniqueIds(keys)` accepts an ordered list of ID fields.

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
	schema.uniqueIds([result, ingredient])
	console.info('recipe-shape-unique-ids ' + schema.uniqueIds().size())
})
```

## What it does

The local schema now uses two fields to build its ID. The example builds a local schema and leaves registered recipes unchanged.
