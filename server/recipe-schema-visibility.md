---
layout: wiki
title: "Check schema visibility"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-visibility ' + recipe.getSchema().isHidden())
})
```

## What it does

The smelting schema reports `false` for `isHidden()`.
