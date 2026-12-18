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
  - core.startup.add-item
  - core.startup.item-tooltip
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_effect with the settings below.
	event
		.create('kubejs:item_effect')
		.food(food => food.nutrition(3).saturation(0.5).effect('minecraft:speed', 200, 0, 1.0))
})
```

## What it does

The consumable contains a Speed effect for 200 ticks with probability 1.
