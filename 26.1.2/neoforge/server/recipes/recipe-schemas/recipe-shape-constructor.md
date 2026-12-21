---
title: Add a recipe constructor
topic_id: core.server.recipe-shape-constructor
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-constructor.example
section: Server scripts
related:
  - core.server.recipe-shape-op
  - core.server.recipe-shape-two
  - core.server.recipe-shape-build-id
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`schema.addConstructor(result, ingredient)` sets the order of the two arguments on a local schema.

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
	// Result key, ingredient key.
	schema.addConstructor(result, ingredient)
	console.info('recipe-shape-constructor ' + schema.constructors().get(2).keys.size())
})
```

## What it does

The two-argument constructor lists two fields. `addConstructor` is the JavaScript name. The example builds a local schema and leaves registered recipes unchanged.
