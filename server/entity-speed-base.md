---
layout: wiki
title: "Set base movement speed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the overworld result in level.
	const level = event.server.overworld()
	// Create the entity used by this example.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	mob.getAttribute('minecraft:movement_speed').setBaseValue(0.25)
	console.info('entity-speed-base ' + mob.getAttribute('minecraft:movement_speed').getBaseValue())
})
```

## What it does

This example uses an unspawned chicken. The movement speed attribute reports a base value of `0.25`.
