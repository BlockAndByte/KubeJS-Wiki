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
  - core.startup.item-lifespan
  - core.startup.item-width
  - core.startup.item-food
  - core.startup.item-gaze
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_eat_time with the settings below.
	event
		.create('kubejs:item_eat_time')
		.food(food => food.nutrition(3).saturation(0.5).eatSeconds(2.5))
})
```

## What it does

Sets the consumable duration to 2.5 seconds.
