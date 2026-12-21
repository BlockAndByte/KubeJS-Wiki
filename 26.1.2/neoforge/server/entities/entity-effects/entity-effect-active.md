---
title: Check for an active effect
topic_id: core.server.entity-effect-active
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-effect-active.example
section: Server scripts
related:
  - core.server.entity-effect-simple
  - core.server.entity-effect-applicable
  - core.server.entity-effect-clear
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`effects.isActive(id)` checks whether the entity currently has the named effect.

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
	console.info('entity-effect-active ' + effects.isActive(id))
})
```

## What it does

This example uses an unspawned chicken. After adding Speed the active check returns `true`.
