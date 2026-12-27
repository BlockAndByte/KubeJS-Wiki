---
title: Set eating time
topic_id: core.startup.item-eat-time
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-eat-time.example
section: Startup scripts
related:
  - core.startup.item-food
  - core.startup.item-edible
  - core.startup.item-remove-effect
  - core.startup.item-quick
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).food(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_eat_time'` | Registry name for the new entry. |
| `callback` | `food => { … }` | Receives the food builder during item registration. |

`food.nutrition(nutrition).saturation(saturation).eatSeconds(seconds)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `3` | Hunger points restored by the food. |
| `saturation` | `0.5` | Multiplier used with nutrition to calculate saturation points. |
| `seconds` | `2.5` | Length of time in seconds. |

Use `.food(callback)` on the item builder. `.eatSeconds(seconds)` sets the time to finish eating.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_eat_time with the settings below.
	event
		.create('kubejs:item_eat_time')
		.food(food => food.nutrition(3).saturation(0.5).eatSeconds(2.5))
})
```

### Example with optional settings

Replace `event.create('kubejs:item_eat_time')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_eat_time').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

Sets the consumable duration to 2.5 seconds.
