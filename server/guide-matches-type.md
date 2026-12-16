---
layout: wiki
title: "Read a recipe’s type ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Read a recipes type ID = ' + recipe.getType().toString())
})
```

## What it does

The glass recipe’s type is `minecraft:smelting`.

The vanilla raw iron and raw copper smelting recipes also return `minecraft:smelting`. [Read their cooking time](guide-matches-time.md).
