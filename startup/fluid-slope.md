---
layout: wiki
title: "Set slope search distance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_slope with the settings below.
	event.create('kubejs:fluid_slope').slopeFindDistance(6)
})
```

## What it does

The registered fluid reports a slope search distance of six blocks.
