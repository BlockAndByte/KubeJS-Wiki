---
title: "Remove a food effect"
topic_id: core.startup.food-effects
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.food-effects.example1
---

Save this in `kubejs/startup_scripts/food-effects.js`. Restart the server.

## Syntax

`food.effect(id, ticks, amplifier, probability)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:speed'` | Identifier of the status effect. |
| `ticks` | `120` | Duration of the effect in game ticks. |
| `amplifier` | `1` | Effect strength, starting at zero for level I. |
| `probability` | `1` | Chance of applying the effect when the food is consumed. |

`food.effect(id, ticks, amplifier, probability)` adds an effect. Removing Strength leaves Speed configured.

## Example

```javascript
// Choose the item registry and supply a callback.
StartupEvents.registry('item', event => {
	// Register a meal and configure its food effects.
	event.create('meal').food(food=>{
		food.hunger(4).saturation(0.5).meat().alwaysEdible().fastToEat()
		// Set Speed for 120 ticks at amplifier 1 with a probability of 1.
		food.effect('minecraft:speed',120,1,1)
		// Set Strength for 80 ticks at amplifier 0 with a probability of 1.
		food.effect('minecraft:strength',80,0,1)
		food.removeEffect('minecraft:strength')
	})
})
```

## What it does

The meal restores four hunger points. Starting at zero saturation and ten hunger, the player gained four saturation points. Eating the meal applied Speed and left Strength inactive.
