---
layout: wiki
title: "Inspect output component values"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-outputs ' +
			recipe
				.outputValues()
				.map(v => v.getValue().toString())
				.join(', ')
	)
})
```

## What it does

The two output values are one glass and `0.1` experience.
