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
  - core.startup.item-durability
  - core.startup.item-only
  - core.startup.item-single
  - core.startup.item-fire
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_quick with the settings below.
	event.create('kubejs:item_quick').food(food => food.nutrition(3).saturation(0.5).fastToEat())
})
```

## What it does

The consumable component reports a duration of approximately 0.8 seconds.
