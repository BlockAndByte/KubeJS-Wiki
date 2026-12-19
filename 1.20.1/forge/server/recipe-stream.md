---
title: "Stream matching recipes"
topic_id: core.server.recipe-stream
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-stream.example1
---

Look for `CORE1201 recipe-stream` in the log.

Save this in `kubejs/server_scripts/recipe-stream.js`. Start the server.

```javascript
// Stream matching recipes.
ServerEvents.recipes(event => {
	const picks = { id: /^minecraft:(diamond|iron)_pickaxe$/ }
	console.info(
		'CORE1201 recipe-stream find ' +
			event.findRecipes(picks).size() +
			'/' +
			event.recipeStream(picks).count() +
			' END'
	)
})
```

## What it does

Calling `event.recipeStream(filter).count()` on the iron and diamond pickaxe ID filter returned two, matching the collection size.
