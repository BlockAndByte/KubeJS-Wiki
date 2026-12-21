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

## Syntax

`ctor.overrideValue(key, value)` records a value for one constructor. The example inspects the override map.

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
	// Load the RecipeConstructor Java class.
	const Constructor = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeConstructor')
	// Create the ctor object used below.
	// Result key, ingredient key.
	const ctor = new Constructor(result, ingredient)
	// Key, value.
	ctor.overrideValue(source.getKey('experience'), 0.25)
	console.info('recipe-shape-override ' + ctor.overrides.size())
})
```

## What it does

The constructor stores one override for experience. The example builds a local schema and leaves registered recipes unchanged.
