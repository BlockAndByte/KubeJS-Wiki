---
title: "Change the crafted stack"
topic_id: core.recipes.modify-result
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.modify-result.example1
---

Save this in `kubejs/server_scripts/modify-result.js`. Start the server.

```javascript
// Replace the hoe recipe.
ServerEvents.recipes(event => {
	// Remove the original recipe ID.
	event.remove({id:'minecraft:diamond_hoe'})
	// Pass the output, grid rows and mapping.
	event.shaped('minecraft:diamond_hoe', [
		'DD',
		' S',
		' S'
	], {D:'minecraft:diamond', S:'minecraft:stick'})
		// Change the result stack before returning it.
		.modifyResult((grid, result) => {
			result.damageValue=3
			return result
		}).id('kubejs:dynamic_hoe')
})
```

## What it does

The result callback set the diamond hoe to three points of damage. The grid reported three rows, three columns, a menu and a player.
