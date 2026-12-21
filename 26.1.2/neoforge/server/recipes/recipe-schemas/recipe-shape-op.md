---
title: Add a local schema setter
topic_id: core.server.recipe-shape-op
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-op.example
section: Server scripts
related:
  - core.server.recipe-shape-constructor
  - core.server.recipe-shape-two
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`schema.setOpFunction(name, key, value)` associates a function name with a key and fixed value. The check verifies registration only.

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
	// Function name, category key, fixed food category.
	schema.setOpFunction(
		'demoCategory',
		source.getKey('category'),
		Java.loadClass('net.minecraft.world.item.crafting.CookingBookCategory').FOOD
	)
	console.info('recipe-shape-op ' + schema.functions.containsKey('demoCategory'))
})
```

## What it does

The function map contains `demoCategory` after registration. This checks the function name only. The example builds a local schema and leaves registered recipes unchanged.
