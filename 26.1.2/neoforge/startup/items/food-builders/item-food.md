---
title: Set food values
topic_id: core.startup.item-food
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-food.example
section: Startup scripts
related:
  - core.startup.item-eat-time
  - core.startup.item-edible
  - core.startup.item-remove-effect
  - core.startup.item-quick
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).food(nutrition, saturationModifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_food'` | Registry name for the new entry. |
| `nutrition` | `5` | Hunger points restored by the food. |
| `saturationModifier` | `0.4` | Multiplier used to calculate the saturation restored. |

`.food(nutrition, saturationModifier)` uses the second value as a multiplier.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_food with the settings below.
	// Nutrition, saturation.
	event.create('kubejs:item_food').food(5, 0.4)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_food')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_food').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

Sets nutrition to 5. The saturation modifier of 0.4 produced 4 saturation points. The food is not marked as always edible.

Use the [food builder callback](item-meal.md) for additional settings such as eating at full hunger. To change an existing food, see [modify beetroot](../item-modifications/item-modify-food.md).
