---
layout: wiki
title: "Prevent item despawning"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.item = Item.of('minecraft:diamond_hoe')
	drop.setNoDespawn()
	console.info('entity-drop-keep ' + drop.age)
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The item’s age changed to the no-despawn sentinel `-32768`.
