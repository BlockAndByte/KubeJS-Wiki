---
layout: wiki
title: "Set fluid blast resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_resistance with the settings below.
	event.create('kubejs:fluid_resistance').explosionResistance(8)
})
```

## What it does

The fluid state reports a blast resistance of 8.
