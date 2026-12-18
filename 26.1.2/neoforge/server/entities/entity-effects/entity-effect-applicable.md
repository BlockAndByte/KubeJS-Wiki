---
title: Check if an effect can apply
topic_id: core.server.entity-effect-applicable
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-effect-applicable.example
section: Server scripts
related:
  - core.server.entity-effect-simple
  - core.server.entity-effect-active
  - core.server.entity-effect-clear
  - core.server.entity-effect-visible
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
	// Load the MobEffectInstance Java class.
	const Effect = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
	// Effect, duration in ticks.
	console.info('entity-effect-applicable ' + effects.isApplicable(new Effect(id, 120)))
})
```

## What it does

This example uses an unspawned chicken. The chicken accepts the supplied Speed instance. The check does not apply the effect.
