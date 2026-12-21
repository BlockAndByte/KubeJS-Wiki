---
title: Read a recipe value with a schema key
topic_id: core.server.guide-matches-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-key.example
section: Server scripts
related:
  - core.server.recipe-serializer
  - core.server.guide-matches-ops
  - core.server.guide-matches-time
  - core.server.guide-matches-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`recipe.getValue(key)` needs a schema key. Use `recipe.get(name)` for a string lookup.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Read a recipe value with a schema key (key) = ' +
			recipe.getValue(recipe.schema.getKey('cookingtime'))
	)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Read a recipe value with a schema key (raw) = ' + recipe.get('cookingtime'))
})
```

## What it does

Resolve the key through the recipe schema before passing it to `getValue`. The shorter `get` accepts the field name directly. Both forms read `200 ticks` here.
