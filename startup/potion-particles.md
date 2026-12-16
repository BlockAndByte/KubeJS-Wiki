---
layout: wiki
title: "Set potion visibility"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_particles with the settings below.
	event.create('kubejs:potion_particles').effect('minecraft:speed', 300, 1, true, false)
})
```

## What it does

The Speed entry has the ambient flag set. Both particles and the icon are disabled.
