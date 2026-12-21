---
title: Set potion visibility
topic_id: core.startup.potion-particles
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-particles.example
section: Startup scripts
related:
  - core.startup.potion-time
  - core.startup.mob-effect-color
  - core.startup.potion-icon
  - core.startup.potion-hidden
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.effect(id, ticks, amplifier, ambient, particles)` sets ambient mode and disables particles here. This overload also left the icon disabled.

## Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_particles with the settings below.
	// Effect, duration in ticks, amplifier, ambient, particles.
	event.create('kubejs:potion_particles').effect('minecraft:speed', 300, 1, true, false)
})
```

## What it does

The Speed entry has the ambient flag set. Both particles and the icon are disabled.
