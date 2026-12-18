---
layout: wiki
title: "Set an item entity lifespan"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.item = Item.of('minecraft:diamond_hoe')
	drop.lifespan = 400
	console.info('entity-drop-life ' + drop.lifespan)
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The item reports a lifespan of 400 ticks.
