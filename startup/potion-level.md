---
layout: wiki
title: "Set a potion amplifier"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_level with the settings below.
	event.create('kubejs:potion_level').effect('minecraft:speed', 300, 1)
})
```

## What it does

The Speed entry lasts 300 ticks and uses amplifier 1 (Speed II).
