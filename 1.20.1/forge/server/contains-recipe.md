---
title: "Check whether a recipe exists"
topic_id: core.server.contains-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.contains-recipe.example1
---

Look for `CORE1201 contains-recipe` in the log.

Save this in `kubejs/server_scripts/contains-recipe.js`. Start the server.

```javascript
// Check whether a recipe exists.
ServerEvents.recipes(event => {
	const exact = { id: 'minecraft:diamond_hoe' }
	console.info(
		'CORE1201 contains-recipe contains ' +
			event.containsRecipe(exact) +
			'/' +
			event.containsRecipe({ id: 'kubejs:absent' }) +
			' END'
	)
})
```

## What it does

Inside the recipe callback, `event.containsRecipe({id: 'minecraft:diamond_hoe'})` returned true. A nonexistent ID returned false.
