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

## What it does

Sets nutrition to 5. The saturation modifier of 0.4 produced 4 saturation points. The food is not marked as always edible.
