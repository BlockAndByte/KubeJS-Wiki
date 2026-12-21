---
title: Read the effect map
topic_id: core.server.entity-effect-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-effect-map.example
section: Server scripts
related:
  - core.server.entity-effect-visible
  - core.server.entity-effect-list
  - core.server.entity-effect-amplifier
  - core.server.entity-effect-timed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `effects.map.size()` to count entries in the effect map.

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
	console.info('entity-effect-map ' + effects.map.size())
})
```

## What it does

This example uses an unspawned chicken. The effect map has one entry after adding Speed.
