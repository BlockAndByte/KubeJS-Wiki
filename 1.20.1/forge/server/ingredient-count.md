---
title: "Set the ingredient count"
topic_id: core.server.ingredient-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-count.example1
---

Look for `CORE1201 ingredient-count` in the log.

Save this in `kubejs/server_scripts/ingredient-count.js`. Start the server.

```javascript
// Set the ingredient count.
ServerEvents.loaded(event => {
	const simple = Ingredient.of('minecraft:stick')
	console.info(
		'CORE1201 ingredient-count count ' +
			[
				simple.asStack().count,
				simple.withCount(3).count,
				// Set the ingredient count.
				Ingredient.of('minecraft:coal', 2).count
			].join('/') +
			' END'
	)
})
```

## What it does

The input from `Ingredient.of('minecraft:coal', 2)` carried count two. The single stick ingredient gave one through `asStack()` and three through `withCount(3)`.
