---
layout: wiki
title: "Check tag membership for oak planks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const obj = Item.of('minecraft:oak_planks').getItem()
	console.info(
		'Check tag membership for oak planks (holder item positive) = ' +
			obj.hasTag('minecraft:planks')
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const obj = Item.of('minecraft:oak_planks').getItem()
	console.info(
		'Check tag membership for oak planks (holder item negative) = ' +
			obj.hasTag('minecraft:missing_example')
	)
})
```

## What it does

The first lookup finds the expected tag. The second returns `false` for the missing tag ID.
