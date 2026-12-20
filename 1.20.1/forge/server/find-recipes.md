---
title: "Find recipe objects"
topic_id: core.server.find-recipes
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-recipes.example1
---

Look for `CORE1201 find-recipes` in the log.

Save this in `kubejs/server_scripts/find-recipes.js`. Start the server.

```javascript
// Find recipe objects.
ServerEvents.recipes(event => {
	const picks = { id: /^minecraft:(diamond|iron)_pickaxe$/ }
	console.info(
		'CORE1201 find-recipes find ' +
			event.findRecipes(picks).size() +
			'/' +
			event.recipeStream(picks).count() +
			' END'
	)
})
```

## What it does

The filter `{id: /^minecraft:(diamond|iron)_pickaxe$/}` matched the diamond and iron pickaxes. Calling `event.findRecipes(filter).size()` returned two. Use the event supplied during loading. A separately constructed recipe event started with no original recipes, additions or reserved IDs. The loaded recipe manager also exposed a non-null Forge condition context.
