---
title: "Change an attribute while an effect lasts"
topic_id: core.startup.effect-attribute
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.effect-attribute.example1
---

Save this in `kubejs/startup_scripts/effect-attribute.js`. Restart the server.

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.category('beneficial')`.

## Example

```javascript
// Choose the status effect registry and supply its callback.
StartupEvents.registry('mob_effect', event => {
	// Register a beneficial effect.
	event.create('heart').category('beneficial')
		// Set the attribute ID, modifier ID, base amount of two and additive operation.
		.modifyAttribute('minecraft:generic.max_health','kubejs:heart_health',2,'addition')
})
```

## What it does

The effect raised the pig's maximum health from 10 to 14 at amplifier one. After eight ticks it expired and maximum health returned to 10.
