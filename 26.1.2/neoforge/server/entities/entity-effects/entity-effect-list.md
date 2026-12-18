---
title: Count active effects
topic_id: core.server.entity-effect-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-effect-list.example
section: Server scripts
related:
  - core.server.entity-effect-clear
  - core.server.entity-effect-visible
  - core.server.entity-effect-map
  - core.server.entity-effect-amplifier
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	// X, y, z.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Load the EntityPotionEffectsJS Java class.
	const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(
		mob
	)
	// Store the identifier for reuse below.
	const id = 'minecraft:speed'
	// Effect, duration in ticks.
	effects.add(id, 120)
	// Effect, duration in ticks.
	effects.add('minecraft:haste', 60)
	console.info('entity-effect-list ' + effects.active.size())
})
```

## What it does

This example uses an unspawned chicken. The active collection contains two effects after adding Speed and Haste.
