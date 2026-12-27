---
title: Build food properties
topic_id: core.startup.item-meal
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-meal.example
section: Startup scripts
related:
  - core.startup.item-effect
  - core.startup.item-quick
  - core.startup.item-remove-effect
  - core.startup.item-edible
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).food(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_meal'` | Registry name for the new entry. |
| `callback` | `food => { … }` | Receives the food builder during item registration. |

`food.nutrition(nutrition).saturation(saturation).alwaysEdible()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `4` | Hunger points restored by the food. |
| `saturation` | `0.5` | Multiplier used with nutrition to calculate saturation points. |

Use `.food(callback)` on the item builder. `.alwaysEdible()` allows eating at full hunger. The saturation modifier is 0.5.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_meal with the settings below.
	event.create('kubejs:item_meal').food(food => food.nutrition(4).saturation(0.5).alwaysEdible())
})
```

### Example with optional settings

Replace `event.create('kubejs:item_meal')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_meal').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

Sets nutrition to 4 and saturation to 4 points. The food component allows eating at full hunger.

The calculation is 4 × 0.5 × 2 = 4 saturation points. For just the two numbers, use [the shorter form](item-food.md). To set the flag explicitly, see [the boolean form](item-edible.md).
