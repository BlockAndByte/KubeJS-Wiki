---
layout: wiki
title: "Read the duration of an absent effect"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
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
