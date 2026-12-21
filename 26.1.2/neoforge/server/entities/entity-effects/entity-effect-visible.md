---
title: Control ambient effects and particles
topic_id: core.server.entity-effect-visible
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-effect-visible.example
section: Server scripts
related:
  - core.server.entity-effect-applicable
  - core.server.entity-effect-clear
  - core.server.entity-effect-list
  - core.server.entity-effect-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`effects.add(id, 120, 1, true, false)` Effect, duration in ticks, amplifier, ambient, show particles.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	// X, y, z.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the effect helper for this chicken.
	const effects = new (Java.loadClass('dev.latvian.mods.kubejs.entity.EntityPotionEffectsJS'))(
		mob
	)
	// Store the identifier for reuse below.
	const id = 'minecraft:speed'
	// Effect, duration in ticks, amplifier, ambient, show particles.
	effects.add(id, 120, 1, true, false)
	console.info(
		'entity-effect-visible ' +
			(effects.getActive(id).ambient + ' / ' + effects.getActive(id).visible)
	)
})
```

## What it does

This example uses an unspawned chicken. The effect reports ambient mode enabled and particle visibility disabled.
