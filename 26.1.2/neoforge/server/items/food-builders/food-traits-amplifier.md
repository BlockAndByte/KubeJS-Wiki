---
title: Read a food effect’s amplifier
topic_id: core.server.food-traits-amplifier
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-amplifier.example
section: Server scripts
related:
  - core.server.food-traits-reset
  - core.server.food-read-seconds
  - core.server.food-traits-duration
  - core.server.food-traits-probability
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`.effect(id, ticks, amplifier, probability)` configures a status effect. Select the first group with `effects.get(0)` and its first effect with `.effects().get(0)`. Read `.amplifier` on that effect.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-amplifier ' +
			new Food()
				// Effect, duration in ticks, amplifier, probability.
				.effect('minecraft:speed', 200, 1, 0.5)
				.effects
				.get(0)
				.effects()
				.get(0)
				.amplifier
	)
})
```

## What it does

Reads the stored Speed amplifier of `1`. The amplifier uses zero-based numbering.
