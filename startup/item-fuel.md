---
layout: wiki
title: "Set an item burn time"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register kubejs:item_fuel with the settings below.
	event.create('kubejs:item_fuel').burnTime(200)
})
```

## What it does

The registered item reports a burn time of 200 ticks.
