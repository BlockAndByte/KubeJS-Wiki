---
title: Register a potion
topic_id: core.startup.register-a-potion
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-a-potion.example
section: Startup scripts
related:
  - core.startup.mob-effect-harmful
  - core.startup.register-a-mob-effect
  - core.startup.mob-effect-instant
  - core.startup.mob-effect-tick
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.effect('minecraft:speed', 120, 1)`.

## Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:audit_potion with the settings below.
	// Effect, duration in ticks, amplifier.
	event.create('kubejs:audit_potion').effect('minecraft:speed', 120, 1)
})
```

## What it does

Registers a potion with one Speed II effect lasting 120 ticks.
