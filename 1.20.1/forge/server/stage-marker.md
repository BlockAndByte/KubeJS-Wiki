---
title: "Write a recipe stage marker"
topic_id: core.recipes.stage-marker
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.stage-marker.example1
---

Save this in `kubejs/server_scripts/stage-marker.js`. Start the server.

## Syntax

`event.stage(filter, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `filter` | Limits which entries the call affects. |
| `stage` | `'gardener'` | Stage name checked by the script. |

Select the recipe by ID and assign the stage name. Inspect the resulting JSON for the marker.

## Example

```javascript
// Handle recipes while loading.
ServerEvents.recipes(event=>{
	// Select the vanilla diamond hoe by recipe ID.
	const filter={id:'minecraft:diamond_hoe'}
	// Pass the filter and the stage name to store.
	event.stage(filter,'gardener')
})
```

## What it does

The diamond hoe recipe acquired a kubejs:stage value of gardener. This test verified the JSON field only. It did not establish any crafting restriction.
