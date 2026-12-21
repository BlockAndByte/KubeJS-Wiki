---
title: Read a food effect’s duration
topic_id: core.server.food-traits-duration
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-duration.example
section: Server scripts
related:
  - core.server.food-read-seconds
  - core.server.food-traits-amplifier
  - core.server.food-traits-probability
  - core.server.food-read-apple
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`.effect(id, ticks, amplifier, probability)` configures a status effect. Select the first group with `effects.get(0)` and its first effect with `.effects().get(0)`. Read `.duration` on that effect.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-duration ' +
			new Food()
				// Effect, duration in ticks, amplifier, probability.
				.effect('minecraft:speed', 200, 1, 0.5)
				.effects
				.get(0)
				.effects()
				.get(0)
				.duration
	)
})
```

## What it does

The first Speed effect has a duration of 200 ticks, or 10 seconds at 20 ticks per second.
