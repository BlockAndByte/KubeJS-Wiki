---
title: "Count matching recipes"
topic_id: core.server.count-recipes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.count-recipes.example1
---

Save this in `kubejs/server_scripts/count-recipes.js`. Start the server.

```javascript
// Count recipes that match both the ID and the output after loading.
ServerEvents.afterRecipes(event => {
	// Match the vanilla diamond hoe recipe.
	const count = event.countRecipes({
		id: 'minecraft:diamond_hoe',
		output: 'minecraft:diamond_hoe'
	})
	console.info('Matching recipes ' + count)
})
```

## What it does

The vanilla diamond hoe recipe matches both filters. The server logs `Matching recipes 1` after loading the recipes.
