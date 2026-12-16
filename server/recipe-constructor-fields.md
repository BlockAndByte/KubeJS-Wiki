---
layout: wiki
title: "List the two-argument constructor fields"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-constructor-fields ' +
			recipe
				.getSchema()
				.constructors()
				.get(2)
				.keys.toArray()
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The two-argument constructor lists `result` first and `ingredient` second.
