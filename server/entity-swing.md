---
layout: wiki
title: "Start a hand swing"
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
	mob.swing('main_hand')
	console.info('entity-swing ' + mob.swinging)
})
```

## What it does

This example uses an unspawned chicken. The main-hand swing sets the entity’s swinging flag to `true`.

On a player, `swing()` selected the main hand. Explicit `main_hand` and `off_hand` selected the corresponding arm when the player was idle.
