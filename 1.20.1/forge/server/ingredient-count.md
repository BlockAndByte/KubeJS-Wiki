---
title: "Set the ingredient count"
topic_id: core.server.ingredient-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-count.example1
---

Look for `ingredient-count` in the log.

Save this in `kubejs/server_scripts/ingredient-count.js`. Start the server.

## Syntax

`simple.withCount(count)`

Set the requested count on a counted ingredient. Compare this with `Ingredient.of(item, count)`.

## Example

```javascript
// Set the ingredient count.
ServerEvents.loaded(event => {
	// Start with an uncounted stick ingredient.
	const simple = Ingredient.of('minecraft:stick')
	console.info(
		'ingredient-count count ' +
			[
				simple.asStack().count,
				simple.withCount(3).count,
				// Set the ingredient count.
				Ingredient.of('minecraft:coal', 2).count
			].join('/')
	)
})
```

## What it does

The input from `Ingredient.of('minecraft:coal', 2)` carried count two. The single stick ingredient gave one through `asStack()` and three through `withCount(3)`.
