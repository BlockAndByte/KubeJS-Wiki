---
title: "Visit each matching recipe"
topic_id: core.server.for-each-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.for-each-recipe.example1
---

Look for `for-each-recipe` in the log.

Save this in `kubejs/server_scripts/for-each-recipe.js`. Start the server.

## Syntax

`event.forEachRecipe(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `picks` | Limits which entries the call affects. |
| `callback` | `r => { … }` | Receives each recipe matching the filter. |

Select recipes with the ID pattern and collect each matching ID in the callback.

## Example

```javascript
// Visit each matching recipe.
ServerEvents.recipes(event => {
	// Select the vanilla iron and diamond pickaxes.
	const picks = { id: /^minecraft:(diamond|iron)_pickaxe$/ }
	let ids = []
	// Visit each matching recipe.
	event.forEachRecipe(picks, r => ids.push(String(r.id)))
	console.info('for-each-recipe loop ' + ids.sort().join(','))
})
```

## What it does

Use `event.forEachRecipe(filter, callback)` and read `r.id` from each recipe passed to the callback. The pickaxe filter delivered one iron and one diamond recipe.
