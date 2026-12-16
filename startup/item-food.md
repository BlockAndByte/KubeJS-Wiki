---
layout: wiki
title: "Set food values"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_food with the settings below.
	event.create('kubejs:item_food').food(5, 0.4)
})
```

## What it does

Sets nutrition to 5. The saturation modifier of 0.4 produced 4 saturation points. The food is not marked as always edible.
