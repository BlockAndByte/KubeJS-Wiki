---
layout: wiki
title: "Set the level decrease"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_decrease with the settings below.
	event.create('kubejs:fluid_decrease').levelDecreasePerBlock(2)
})
```

## What it does

The registered fluid reports a level decrease of two per block.
