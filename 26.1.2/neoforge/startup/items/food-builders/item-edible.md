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

## What it does

Calling `alwaysEdible(false)` after enabling the flag leaves `canAlwaysEat` set to `false`.
