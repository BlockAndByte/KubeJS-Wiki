---
title: Read a list element type
topic_id: core.server.recipe-part-list-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-list-type.example
section: Server scripts
related:
  - core.server.recipe-part-self
  - core.server.recipe-part-allow-empty
  - core.server.recipe-part-type
  - core.server.recipe-part-codec
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asList().typeInfo().toString()`

`ingredient.asList().typeInfo()` describes the list and its element type.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-list-type ' + ingredient.asList().typeInfo().toString())
})
```

## What it does

The component reports a list of Minecraft ingredients.
