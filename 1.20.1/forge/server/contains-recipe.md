---
title: "Check whether a recipe exists"
topic_id: core.server.contains-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.contains-recipe.example1
---

Look for `contains-recipe` in the log.

Save this in `kubejs/server_scripts/contains-recipe.js`. Start the server.

## Syntax

`event.containsRecipe(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `exact` | Limits which entries the call affects. |

Pass an ID filter to ask whether any recipe matches.

## Example

```javascript
// Check whether a recipe exists.
ServerEvents.recipes(event => {
	// Select only the vanilla diamond hoe.
	const exact = { id: 'minecraft:diamond_hoe' }
	console.info(
		'contains-recipe contains ' +
			// Look for the vanilla recipe.
			event.containsRecipe(exact) +
			'/' +
			// Check a deliberately absent ID.
			event.containsRecipe({ id: 'kubejs:absent' })
	)
})
```

## What it does

Inside the recipe callback, `event.containsRecipe({id: 'minecraft:diamond_hoe'})` returned true. A nonexistent ID returned false.
