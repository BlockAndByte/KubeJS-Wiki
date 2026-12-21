---
title: Identify the effect left after removal
topic_id: core.server.food-traits-remaining
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-remaining.example
section: Server scripts
related:
  - core.server.food-traits-count
  - core.server.food-traits-gold
  - core.server.food-traits-reset
  - core.server.food-read-seconds
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`.effect(id, ticks, amplifier, probability)` configures a status effect. `removeEffect(id)` removes Speed. Read the first remaining effect’s `.duration` in ticks.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-remaining ' +
			new Food()
				// Effect, duration in ticks, amplifier, probability.
				.effect('minecraft:speed', 200, 1, 0.5)
				// Effect, duration in ticks, amplifier, probability.
				.effect('minecraft:haste', 100, 0, 1)
				.removeEffect('minecraft:speed')
				.effects
				.get(0)
				.effects()
				.get(0)
				.duration
	)
})
```

## What it does

Speed starts at 200 ticks and Haste at 100. After removing Speed, the first remaining effect lasts 100 ticks, matching Haste.
