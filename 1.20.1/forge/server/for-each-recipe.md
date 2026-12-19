---
title: "Visit each matching recipe"
topic_id: core.server.for-each-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.for-each-recipe.example1
---

Look for `CORE1201 for-each-recipe` in the log.

Save this in `kubejs/server_scripts/for-each-recipe.js`. Start the server.

```javascript
// Visit each matching recipe.
ServerEvents.recipes(event => {
	const picks = { id: /^minecraft:(diamond|iron)_pickaxe$/ }
	let ids = []
	// Visit each matching recipe.
	event.forEachRecipe(picks, r => ids.push(String(r.id)))
	console.info('CORE1201 for-each-recipe loop ' + ids.sort().join(',') + ' END')
})
```

## What it does

Use `event.forEachRecipe(filter, callback)` and read `r.id` from each recipe passed to the callback. The pickaxe filter delivered one iron and one diamond recipe.
