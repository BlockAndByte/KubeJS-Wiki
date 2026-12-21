---
title: Count included recipe keys
topic_id: core.server.recipe-shape-included
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-included.example
section: Server scripts
related:
  - core.server.recipe-shape-unique-id
  - core.server.recipe-shape-unique-ids
  - core.server.recipe-schema-inputs
  - core.server.recipe-schema-outputs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`source.includedKeys.size()` counts fields after exclusions.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the schema attached to the glass recipe.
	const source = recipe.schema
	console.info('recipe-shape-included ' + source.includedKeys.size())
})
```

## What it does

The schema reports four included fields.
