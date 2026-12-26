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
| `callback` | `food => { … }` | Configures what happens when the item is eaten. |

`food.nutrition(nutrition).saturation(saturation).fastToEat()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `nutrition` | `3` | Hunger points restored by the food. |
| `saturation` | `0.5` | Saturation supplied by the food. |

Use `.food(callback)` on the item builder. `.fastToEat()` selects the shorter use duration.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_quick with the settings below.
	event.create('kubejs:item_quick').food(food => food.nutrition(3).saturation(0.5).fastToEat())
})
```

## What it does

The consumable component reports a duration of approximately 0.8 seconds.
