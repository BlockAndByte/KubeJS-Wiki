---
title: Override a constructor value
topic_id: core.server.recipe-shape-override
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-override.example
section: Server scripts
related:
  - core.server.recipe-schema-key
  - core.server.recipe-shape-unique
  - core.server.recipe-shape-type
  - core.server.recipe-shape-key-role
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the schema result in source.
	const source = recipe.schema
	// Load the RecipeSchema Java class.
	const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
	// Store the key result in result.
	const result = source.getKey('result')
	// Store the key result in ingredient.
	const ingredient = source.getKey('ingredient')
	// Create the schema object used below.
	// Key, ingredient key.
	const schema = new Schema(result, ingredient)
	// Load the RecipeConstructor Java class.
	const Constructor = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeConstructor')
	// Create the ctor object used below.
	// Key, ingredient key.
	const ctor = new Constructor(result, ingredient)
	// Key, value.
	ctor.overrideValue(source.getKey('experience'), 0.25)
	console.info('recipe-shape-override ' + ctor.overrides.size())
})
```

## What it does

The constructor stores one override for experience. The example builds a local schema and leaves registered recipes unchanged.
