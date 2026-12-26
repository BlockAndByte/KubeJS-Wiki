---
title: "Stream matching recipes"
topic_id: core.server.recipe-stream
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-stream.example1
---

Look for `recipe-stream` in the log.

Save this in `kubejs/server_scripts/recipe-stream.js`. Start the server.

## Syntax

`event.recipeStream(filter).count()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `picks` | Limits which entries the call affects. |

Count the matching stream entries with `.count()`.

## Example

```javascript
// Stream matching recipes.
ServerEvents.recipes(event => {
	// Select the vanilla iron and diamond pickaxes.
	const picks = { id: /^minecraft:(diamond|iron)_pickaxe$/ }
	console.info(
		'recipe-stream find ' +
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
