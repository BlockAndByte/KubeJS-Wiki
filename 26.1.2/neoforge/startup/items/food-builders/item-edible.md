---
title: Require hunger to eat
topic_id: core.startup.item-edible
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-edible.example
section: Startup scripts
related:
  - core.startup.item-remove-effect
  - core.startup.item-eat-time
  - core.startup.item-food
  - core.startup.item-quick
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).food(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_edible'` | Registry name for the new entry. |
| `callback` | `food => { … }` | Receives the food builder during item registration. |

`food.nutrition(nutrition).saturation(saturation).alwaysEdible(enabled).alwaysEdible(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `3` | Hunger points restored by the food. |
| `saturation` | `0.5` | Multiplier used with nutrition to calculate saturation points. |
| `alwaysEdible.enabled` | `true` | Determines whether a player with full hunger can eat this food. |
| `alwaysEdible.enabled (2)` | `false` | Determines whether a player with full hunger can eat this food. |

Use `.food(callback)` on the item builder. `.alwaysEdible(enabled)` controls whether a full player can eat the item. The last call wins.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_edible with the settings below.
	event
		.create('kubejs:item_edible')
		.food(food => food.nutrition(3).saturation(0.5).alwaysEdible(true).alwaysEdible(false))
})
```

### Example with optional settings

Replace `event.create('kubejs:item_edible')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_edible').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

Calling `alwaysEdible(false)` after enabling the flag leaves `canAlwaysEat` set to `false`.
