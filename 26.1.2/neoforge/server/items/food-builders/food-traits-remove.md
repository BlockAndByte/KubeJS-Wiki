---
title: Count effects after removing Speed
topic_id: core.server.food-traits-remove
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-remove.example
section: Server scripts
related:
  - core.server.food-traits-chorus
  - core.server.food-traits-speed
  - core.server.food-traits-count
  - core.server.food-traits-gold
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`.effect(id, ticks, amplifier, probability)` configures a status effect. `removeEffect(id)` removes Speed. Count the remaining groups with `effects.size()`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-remove ' +
			new Food()
				// Effect, duration in ticks, amplifier, probability.
				.effect('minecraft:speed', 200, 1, 0.5)
				// Effect, duration in ticks, amplifier, probability.
				.effect('minecraft:haste', 100, 0, 1)
				.removeEffect('minecraft:speed')
				.effects
				.size()
	)
})
```

## What it does

Adds Speed and Haste and removes Speed. One effect group remains. [Check the remaining duration](food-traits-remaining.md) to distinguish the two.
