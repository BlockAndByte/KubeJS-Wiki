---
title: Check schema functions
topic_id: core.server.recipe-shape-functions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-functions.example
section: Server scripts
related:
  - core.server.recipe-schema-optional
  - core.server.recipe-schema-generated
  - core.server.recipe-schema-visibility
  - core.server.recipe-shape-key-write
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`source.functions.size()`

Counts functions on the schema itself. Individual keys can also supply methods.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the schema attached to the glass recipe.
	const source = recipe.schema
	console.info('recipe-shape-functions ' + source.functions.size())
})
```

## What it does

The schema’s own function map was empty. The field-level functions are separate.
