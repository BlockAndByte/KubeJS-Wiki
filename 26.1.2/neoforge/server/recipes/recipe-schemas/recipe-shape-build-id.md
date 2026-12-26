---
title: Calculate the schema ID of a recipe
topic_id: core.server.recipe-shape-build-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-build-id.example
section: Server scripts
related:
  - core.server.recipe-schema-optional
  - core.server.recipe-schema-generated
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`source.buildUniqueId(recipe)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `recipe` | `recipe` | Recipe whose contents supply the generated identifier. |

`source.buildUniqueId(recipe)` derives a path from the recipe using the schema’s ID fields.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the schema attached to the glass recipe.
	const source = recipe.schema
	console.info('recipe-shape-build-id ' + source.buildUniqueId(recipe))
})
```

## What it does

The smelting schema derives the path `glass` from this recipe.
