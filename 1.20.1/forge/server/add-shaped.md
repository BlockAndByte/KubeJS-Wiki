---
title: "Add a shaped recipe"
topic_id: core.recipes.add-shaped
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-shaped.example1
---

Save this in `kubejs/server_scripts/add-shaped.js`. Start the server.

```javascript
// Replace the vanilla hoe recipe during recipe loading.
ServerEvents.recipes(event => {
	// Remove the old recipe by ID.
	event.remove({ id: 'minecraft:diamond_hoe' })
	// Pass the output, the three rows and the ingredient key.
	event.shaped('minecraft:diamond_hoe', ['DD', ' S', ' S'], {
		D: 'minecraft:diamond',
		S: 'minecraft:stick'
	}).id('kubejs:probe_hoe')
})
```

## What it does

The top row takes two diamonds. Place one stick below the right diamond and another directly below it. The original recipe ID is removed and the new ID produces a diamond hoe. The diamond pickaxe recipe stays available.
