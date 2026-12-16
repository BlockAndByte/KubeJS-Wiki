---
layout: wiki
title: "Require hunger to eat"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_edible with the settings below.
	event
		.create('kubejs:item_edible')
		.food(food => food.nutrition(3).saturation(0.5).alwaysEdible(true).alwaysEdible(false))
})
```

## What it does

Calling `alwaysEdible(false)` after enabling the flag leaves `canAlwaysEat` set to `false`.
