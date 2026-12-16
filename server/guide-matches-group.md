---
layout: wiki
title: "Check for an empty recipe group"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Check for an empty recipe group = ' + (recipe.getGroup() === ''))
})
```

## What it does

The vanilla glass recipe has an empty group string. The comparison returns `true`.
