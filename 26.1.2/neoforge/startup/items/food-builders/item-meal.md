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

Use `.food(callback)` on the item builder. `.alwaysEdible()` allows eating at full hunger. The saturation modifier is 0.5.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_meal with the settings below.
	event.create('kubejs:item_meal').food(food => food.nutrition(4).saturation(0.5).alwaysEdible())
})
```

## What it does

Sets nutrition to 4 and saturation to 4 points. The food component allows eating at full hunger.
