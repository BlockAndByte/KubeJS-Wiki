---
title: Clear active effects
topic_id: core.server.entity-effect-clear
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-effect-clear.example
section: Server scripts
related:
  - core.server.entity-effect-active
  - core.server.entity-effect-applicable
  - core.server.entity-effect-visible
  - core.server.entity-effect-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`effects.clear()` removes all active effects. Check `effects.isActive(id)` afterward for Speed.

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
	effects.clear()
	console.info('entity-effect-clear ' + effects.isActive(id))
})
```

## What it does

This example uses an unspawned chicken. Clears the effects. The Speed check now returns `false`.
