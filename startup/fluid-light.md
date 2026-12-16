---
layout: wiki
title: "Make a fluid emit light"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_light with the settings below.
	event.create('kubejs:fluid_light').type(type => type.lightLevel(9))
})
```

## What it does

The fluid type reports light level 9.
