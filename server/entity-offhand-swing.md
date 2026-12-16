---
layout: wiki
title: "Swing the off hand"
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
	mob.swing('off_hand')
	console.info('entity-offhand-swing ' + mob.swingingArm.name())
})
```

## What it does

This example uses an unspawned chicken. The swinging arm reports `OFF_HAND`.
