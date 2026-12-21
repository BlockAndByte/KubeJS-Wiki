---
title: Add a default effect
topic_id: core.server.entity-effect-simple
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-effect-simple.example
section: Server scripts
related:
  - core.server.entity-effect-active
  - core.server.entity-effect-applicable
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`effects.add(id)` uses the default duration. Read the tick count back with `effects.getDuration(id)`.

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
	effects.add(id)
	console.info('entity-effect-simple ' + effects.getDuration(id))
})
```

## What it does

This example uses an unspawned chicken. The one-argument `add` call gave Speed a duration of 200 ticks.
