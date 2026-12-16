---
layout: wiki
title: "Check for an active effect"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Load the EntityPotionEffectsJS Java class.
	const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(
		mob
	)
	// Store the identifier for reuse below.
	const id = 'minecraft:speed'
	effects.add(id, 120)
	console.info('entity-effect-active ' + effects.isActive(id))
})
```

## What it does

This example uses an unspawned chicken. After adding Speed the active check returns `true`.
