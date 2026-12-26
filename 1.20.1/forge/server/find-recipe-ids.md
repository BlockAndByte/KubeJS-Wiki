---
title: "Find matching IDs"
topic_id: core.server.find-recipe-ids
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-recipe-ids.example1
---

Look for `find-recipe-ids` in the log.

Save this in `kubejs/server_scripts/find-recipe-ids.js`. Start the server.

## Syntax

`event.findRecipeIds(filter).toString()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `exact` | Limits which entries the call affects. |

Pass a filter to collect the matching identifiers.

## Example

```javascript
// Find matching IDs.
ServerEvents.recipes(event => {
	// Select only the vanilla diamond hoe.
	const exact = { id: 'minecraft:diamond_hoe' }
	console.info(
		'find-recipe-ids ids ' + event.findRecipeIds(exact).toString()
	)
})
```

## What it does

The result of `event.findRecipeIds({id: 'minecraft:diamond_hoe'})` contained just the diamond hoe ID.
