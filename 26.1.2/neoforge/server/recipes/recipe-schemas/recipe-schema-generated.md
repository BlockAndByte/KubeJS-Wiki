---
title: Check generated constructors
topic_id: core.server.recipe-schema-generated
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-schema-generated.example
section: Server scripts
related:
  - core.server.recipe-shape-build-id
  - core.server.recipe-schema-optional
  - core.server.recipe-shape-functions
  - core.server.recipe-schema-visibility
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.schema.constructorsGenerated()`

`schema.constructorsGenerated()` checks whether the schema generated its constructors.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-generated ' + recipe.schema.constructorsGenerated())
})
```

## What it does

The smelting schema reports that its constructors were generated.
