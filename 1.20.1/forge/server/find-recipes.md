---
title: "Find recipe objects"
topic_id: core.server.find-recipes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-recipes.example1
---

Look for `find-recipes` in the log.

Save this in `kubejs/server_scripts/find-recipes.js`. Start the server.

## Syntax

`event.findRecipes(filter).size()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `picks` | Limits which entries the call affects. |

Count the returned recipe objects with `.size()`.

## Example

```javascript
// Find recipe objects.
ServerEvents.recipes(event => {
	// Select the vanilla iron and diamond pickaxes.
	const picks = { id: /^minecraft:(diamond|iron)_pickaxe$/ }
	console.info(
		'find-recipes find ' +
			// Read the collection size.
			event.findRecipes(picks).size() +
			'/' +
			// Count the stream entries.
			event.recipeStream(picks).count()
	)
})
```

## What it does

Both counts are two because the ID pattern matches the iron and diamond pickaxes.
