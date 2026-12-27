---
title: Make a fast snack
topic_id: core.startup.item-quick
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-quick.example
section: Startup scripts
related:
  - core.startup.item-meal
  - core.startup.item-effect
  - core.startup.item-remove-effect
  - core.startup.item-edible
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).food(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_quick'` | Registry name for the new entry. |
| `callback` | `food => { … }` | Receives the food builder during item registration. |

`food.nutrition(nutrition).saturation(saturation).fastToEat()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `3` | Hunger points restored by the food. |
| `saturation` | `0.5` | Multiplier used with nutrition to calculate saturation points. |

Use `.food(callback)` on the item builder. `.fastToEat()` selects the shorter use duration.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_quick with the settings below.
	event.create('kubejs:item_quick').food(food => food.nutrition(3).saturation(0.5).fastToEat())
})
```

### Example with optional settings

Replace `event.create('kubejs:item_quick')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_quick').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The consumable component reports a duration of approximately 0.8 seconds.
