---
title: Remove a food effect
topic_id: core.startup.item-remove-effect
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-remove-effect.example
section: Startup scripts
related:
  - core.startup.item-edible
  - core.startup.item-effect
  - core.startup.item-eat-time
  - core.startup.item-food
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Use `.food(callback)` on the item builder. `.effect(id, ticks, amplifier, probability)` adds Speed to the builder. `.removeEffect(id)` removes it before registration.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_remove_effect with the settings below.
	event
		.create('kubejs:item_remove_effect')
		.food(food =>
			food
				.nutrition(3)
				.saturation(0.5)
				// Effect, duration in ticks, amplifier, probability.
				.effect('minecraft:speed', 200, 0, 1.0)
				.removeEffect('minecraft:speed'))
})
```

## What it does

Adds Speed and removes it again. The final list of consumption effects is empty.
