---
title: Set an active effect duration
topic_id: core.server.entity-effect-timed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-effect-timed.example
section: Server scripts
related:
  - core.server.entity-effect-map
  - core.server.entity-effect-amplifier
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`effects.add(id, ticks)` sets a specific duration. Pass the same ID to `effects.getDuration(id)` to check it.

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
	// Effect, duration in ticks.
	effects.add(id, 120)
	console.info('entity-effect-timed ' + effects.getDuration(id))
})
```

## What it does

This example uses an unspawned chicken. Adds Speed for 120 ticks and reads back the duration.
