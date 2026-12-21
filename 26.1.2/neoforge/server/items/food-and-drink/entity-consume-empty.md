---
title: Read the duration of an absent effect
topic_id: core.server.entity-consume-empty
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-empty.example
section: Server scripts
related:
  - core.server.entity-consume-plainfull
  - core.server.entity-consume-ordinary
  - core.server.entity-consume-bottle
  - core.server.entity-consume-honey
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Call `effects.getDuration(id)` on the chicken before applying Speed to check the value for a missing effect.

## Example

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
	console.info('entity-consume-empty ' + effects.getDuration('minecraft:speed'))
})
```

## What it does

The chicken starts without Speed. The effect helper reports `0` ticks for this absent effect.
