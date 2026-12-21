---
title: Set a potion amplifier
topic_id: core.startup.potion-level
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-level.example
section: Startup scripts
related:
  - core.startup.mob-effect-instant
  - core.startup.mob-effect-tick
  - core.startup.potion-time
  - core.startup.mob-effect-color
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.effect('minecraft:speed', 300, 1)`.

## Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_level with the settings below.
	// Effect, duration in ticks, amplifier.
	event.create('kubejs:potion_level').effect('minecraft:speed', 300, 1)
})
```

## What it does

The Speed entry lasts 300 ticks and uses amplifier 1 (Speed II).
