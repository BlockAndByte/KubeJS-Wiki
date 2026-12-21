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

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

Chain `.effect(id, ticks, amplifier)` once for each effect. Each entry has its own duration and amplifier.

## Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_multiple with the settings below.
	event
		.create('kubejs:potion_multiple')
		// Effect, duration in ticks, amplifier.
		.effect('minecraft:speed', 300, 1)
		// Effect, duration in ticks, amplifier.
		.effect('minecraft:haste', 200, 0)
})
```

## What it does

The potion holds Speed II for 300 ticks and Haste I for 200 ticks.
