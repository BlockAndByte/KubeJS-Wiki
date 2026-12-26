---
title: Read an ingredient component type
topic_id: core.server.recipe-part-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-type.example
section: Server scripts
related:
  - core.server.recipe-part-allow-empty
  - core.server.recipe-part-list-type
  - core.server.recipe-part-codec
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.typeInfo().toString()`

`ingredient.typeInfo()` describes the type expected by the field.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-type ' + ingredient.typeInfo().toString())
})
```

## What it does

The smelting ingredient field reports the Minecraft `Ingredient` type.
