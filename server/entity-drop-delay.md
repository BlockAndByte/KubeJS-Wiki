---
layout: wiki
title: "Set the default pickup delay"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const drop = event.server.overworld().createEntity('minecraft:item')
	drop.setItem(Item.of('minecraft:diamond_hoe'))
	drop.setDefaultPickUpDelay()
	console.info('entity-drop-delay ' + drop.hasPickUpDelay())
})
```

## What it does

The example uses a diamond hoe item entity without spawning it. The default pickup delay makes the delay check return `true`.
