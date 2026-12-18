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
  - core.startup.item-immune
  - core.startup.item-snow
  - core.startup.item-dynamic-life
  - core.startup.item-action
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_meal with the settings below.
	event.create('kubejs:item_meal').food(food => food.nutrition(4).saturation(0.5).alwaysEdible())
})
```

## What it does

Sets nutrition to 4 and saturation to 4 points. The food component allows eating at full hunger.
