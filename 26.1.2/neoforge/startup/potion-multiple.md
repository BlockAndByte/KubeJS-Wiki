---
title: Combine two potion effects
topic_id: core.startup.potion-multiple
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-multiple.example
section: Startup scripts
related:
  - core.startup.potion-basic
  - core.startup.mob-effect-category
  - core.startup.mob-effect-beneficial
  - core.startup.mob-effect-harmful
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_multiple with the settings below.
	event
		.create('kubejs:potion_multiple')
		.effect('minecraft:speed', 300, 1)
		.effect('minecraft:haste', 200, 0)
})
```

## What it does

The potion holds Speed II for 300 ticks and Haste I for 200 ticks.
