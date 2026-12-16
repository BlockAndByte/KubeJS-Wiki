---
layout: wiki
title: "Add Speed to a potion"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_basic with the settings below.
	event.create('kubejs:potion_basic').effect('minecraft:speed')
})
```

## What it does

The Speed entry has duration 0 and amplifier 0. Specify a duration for a timed effect.
