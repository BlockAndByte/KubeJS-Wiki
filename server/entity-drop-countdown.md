---
layout: wiki
title: "Read the time until despawn"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.setItem(Item.of('minecraft:diamond_hoe'))
	drop.setLifespan(825)
	console.info('entity-drop-countdown ' + drop.getTicksUntilDespawn())
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. A newly created item with a lifespan of 825 reports 825 ticks remaining.
