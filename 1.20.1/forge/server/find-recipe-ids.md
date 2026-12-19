---
title: "Find matching IDs"
topic_id: core.server.find-recipe-ids
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-recipe-ids.example1
---

Look for `CORE1201 find-recipe-ids` in the log.

Save this in `kubejs/server_scripts/find-recipe-ids.js`. Start the server.

```javascript
// Find matching IDs.
ServerEvents.recipes(event => {
	const exact = { id: 'minecraft:diamond_hoe' }
	console.info(
		'CORE1201 find-recipe-ids ids ' + event.findRecipeIds(exact).toString() + ' END'
	)
})
```

## What it does

The result of `event.findRecipeIds({id: 'minecraft:diamond_hoe'})` contained just the diamond hoe ID.
