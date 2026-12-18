---
title: Set a potion duration
topic_id: core.startup.potion-time
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-time.example
section: Startup scripts
related:
  - core.startup.mob-effect-tick
  - core.startup.potion-level
  - core.startup.mob-effect-color
  - core.startup.potion-particles
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_time with the settings below.
	// Effect, duration in ticks.
	event.create('kubejs:potion_time').effect('minecraft:speed', 300)
})
```

## What it does

The Speed entry lasts 300 ticks and uses amplifier 0.
