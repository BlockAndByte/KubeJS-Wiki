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

`event.create(id).food(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_effect'` | Registry name for the new entry. |
| `callback` | `food => { … }` | Receives the food builder during item registration. |

`food.nutrition(nutrition).saturation(saturation).effect(id, ticks, amplifier, probability)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `3` | Hunger points restored by the food. |
| `saturation` | `0.5` | Multiplier used with nutrition to calculate saturation points. |
| `id` | `'minecraft:speed'` | Identifier of the status effect. |
| `ticks` | `200` | Duration of the effect in game ticks. |
| `amplifier` | `0` | Effect strength, starting at zero for level I. |
| `probability` | `1.0` | Chance of applying the effect when the food is consumed. |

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

### Example with optional settings

Replace `event.create('kubejs:item_effect')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_effect').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The consumable contains a Speed effect for 200 ticks with probability 1.
