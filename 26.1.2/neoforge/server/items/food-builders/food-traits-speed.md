---
title: Count configured food effect groups
topic_id: core.server.food-traits-speed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.food-traits-speed.example
section: Server scripts
related:
  - core.server.food-traits-empty
  - core.server.food-traits-chorus
  - core.server.food-traits-remove
  - core.server.food-traits-count
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`.effect(id, ticks, amplifier, probability)` configures a status effect. Read `effects.size()` for the number of status effect groups.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the FoodBuilder Java class.
	const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
	console.info(
		// Effect, duration in ticks, amplifier, probability.
		'food-traits-speed ' + new Food().effect('minecraft:speed', 200, 1, 0.5).effects.size()
	)
})
```

## What it does

Adds a Speed effect to a temporary builder. Its list contains one effect group.
