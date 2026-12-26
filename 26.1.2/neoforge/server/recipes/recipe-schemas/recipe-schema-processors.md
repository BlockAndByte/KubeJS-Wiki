---
title: Count recipe post-processors
topic_id: core.server.recipe-schema-processors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-schema-processors.example
section: Server scripts
related:
  - core.server.recipe-schema-outputs
  - core.server.recipe-schema-constructors
  - core.server.recipe-schema-required
  - core.server.recipe-schema-key
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.schema.postProcessors().size()`

`schema.postProcessors().size()` counts post-processors attached to this schema.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-processors ' + recipe.schema.postProcessors().size())
})
```

## What it does

The smelting schema reports zero post-processors.
