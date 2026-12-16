---
layout: wiki
title: "Clear active effects"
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
	effects.clear()
	console.info('entity-effect-clear ' + effects.isActive(id))
})
```

## What it does

This example uses an unspawned chicken. Clears the effects. The Speed check now returns `false`.
