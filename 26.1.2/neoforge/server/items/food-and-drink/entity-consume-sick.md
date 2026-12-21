---
title: Honey clears an active poison effect
topic_id: core.server.entity-consume-sick
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-consume-sick.example
section: Server scripts
related:
  - core.server.entity-consume-golden-apple
  - core.server.entity-consume-honey-bottle
  - core.server.entity-consume-keep
  - core.server.entity-consume-milk-bucket
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`stack.finishUsingItem(level, consumer)` immediately completes one use. The example passes the Overworld and an unspawned chicken. Check `effects.isActive(id)` afterward to see whether the effect remains.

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
	// Effect, duration in ticks.
	effects.add('minecraft:poison', 120)
	// Finish using the stack in the Overworld with the chicken as the consumer.
	Item.of('minecraft:honey_bottle').finishUsingItem(event.server.overworld(), mob)
	console.info('entity-consume-sick ' + effects.isActive('minecraft:poison'))
})
```

## What it does

Gives an unspawned chicken Poison for 120 ticks and immediately finishes using honey. The check for Poison returns `false`.
