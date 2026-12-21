---
title: Set an active effect amplifier
topic_id: core.server.entity-effect-amplifier
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-effect-amplifier.example
section: Server scripts
related:
  - core.server.entity-effect-list
  - core.server.entity-effect-map
  - core.server.entity-effect-timed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`effects.add(id, ticks, amplifier)` uses a zero-based amplifier. Use `1` for Speed II.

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
	// Effect, duration in ticks, amplifier.
	effects.add(id, 120, 1)
	console.info('entity-effect-amplifier ' + effects.getActive(id).amplifier)
})
```

## What it does

This example uses an unspawned chicken. The Speed instance reports amplifier 1, corresponding to Speed II.
