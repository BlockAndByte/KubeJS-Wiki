---
title: Count recipe constructors
topic_id: core.server.recipe-schema-constructors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-schema-constructors.example
section: Server scripts
related:
  - core.server.recipe-schema-inputs
  - core.server.recipe-schema-outputs
  - core.server.recipe-schema-processors
  - core.server.recipe-schema-required
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.schema.constructors().size()`

`schema.constructors().size()` counts constructor entries, independent of how many arguments each accepts.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-constructors ' + recipe.schema.constructors().size())
})
```

## What it does

The smelting schema exposes three constructor entries.
