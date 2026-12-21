---
title: Build a two-field schema
topic_id: core.server.recipe-shape-two
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-two.example
section: Server scripts
related:
  - core.server.recipe-shape-op
  - core.server.recipe-shape-constructor
  - core.server.recipe-shape-build-id
  - core.server.recipe-schema-optional
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`new Schema(result, ingredient)` creates a local schema from the two keys in the given order.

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
	console.info('recipe-shape-two ' + (schema.inputCount() + ' / ' + schema.outputCount()))
})
```

## What it does

The new schema reports one input field and one output field. The example builds a local schema and leaves registered recipes unchanged.
