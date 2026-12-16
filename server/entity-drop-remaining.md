---
layout: wiki
title: "Set the time until despawn"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.setItem(Item.of('minecraft:diamond_hoe'))
	drop.setTicksUntilDespawn(250)
	console.info('entity-drop-remaining ' + drop.getTicksUntilDespawn())
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The item reports 250 ticks remaining before despawn.
