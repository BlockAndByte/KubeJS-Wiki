---
title: Read a food effect’s probability
topic_id: core.server.food-traits-probability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-probability.example
section: Server scripts
related:
  - core.server.food-traits-amplifier
  - core.server.food-traits-duration
  - core.server.food-read-apple
  - core.server.food-read-bowl
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`.effect(id, ticks, amplifier, probability)` configures a status effect. `effects.get(0).probability()` reads the configured chance for the first group.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		'food-traits-probability ' +
			// Effect, duration in ticks, amplifier, probability.
			new Food().effect('minecraft:speed', 200, 1, 0.5).effects.get(0).probability()
	)
})
```

## What it does

Reads back the configured probability of `0.5` (50%). This checks the stored chance without rolling it.
