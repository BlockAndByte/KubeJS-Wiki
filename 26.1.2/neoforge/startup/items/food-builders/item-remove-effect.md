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

`event.create(id).food(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_remove_effect'` | Registry name for the new entry. |
| `callback` | `food => { … }` | Receives the food builder during item registration. |

`food.nutrition(nutrition).saturation(saturation).effect(id, ticks, amplifier, probability).removeEffect(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `3` | Hunger points restored by the food. |
| `saturation` | `0.5` | Multiplier used with nutrition to calculate saturation points. |
| `effect.id` | `'minecraft:speed'` | Identifier of the status effect. |
| `ticks` | `200` | Duration of the effect in game ticks. |
| `amplifier` | `0` | Effect strength, starting at zero for level I. |
| `probability` | `1.0` | Chance of applying the effect when the food is consumed. |
| `removeEffect.id` | `'minecraft:speed'` | Identifier of the status effect. |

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

### Example with optional settings

Replace `event.create('kubejs:item_remove_effect')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_remove_effect').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

Adds Speed and removes it again. The final list of consumption effects is empty.
