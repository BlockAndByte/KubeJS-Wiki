---
title: Add a food effect
topic_id: core.startup.item-effect
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-effect.example
section: Startup scripts
related:
  - core.startup.item-remove-effect
  - core.startup.item-meal
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Use `.food(callback)` on the item builder. `.effect(id, ticks, amplifier, probability)` adds Speed I for 200 ticks with a 100% chance.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_effect with the settings below.
	event
		.create('kubejs:item_effect')
		// Effect, duration in ticks, amplifier, probability.
		.food(food => food.nutrition(3).saturation(0.5).effect('minecraft:speed', 200, 0, 1.0))
})
```

## What it does

The consumable contains a Speed effect for 200 ticks with probability 1.
