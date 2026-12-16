---
layout: wiki
title: "Make a fast snack"
section: Startup scripts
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
