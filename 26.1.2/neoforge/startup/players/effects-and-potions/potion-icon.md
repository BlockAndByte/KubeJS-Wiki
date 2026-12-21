---
title: Set the potion icon flag
topic_id: core.startup.potion-icon
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-icon.example
section: Startup scripts
related:
  - core.startup.mob-effect-color
  - core.startup.potion-particles
  - core.startup.potion-hidden
  - core.startup.mob-effect-toggle
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.effect(id, ticks, amplifier, ambient, particles, icon)` allows separate flags for particle and icon visibility.

## Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_icon with the settings below.
	// Effect, duration in ticks, amplifier, ambient, particles, icon.
	event.create('kubejs:potion_icon').effect('minecraft:speed', 300, 1, true, false, true)
})
```

## What it does

The ambient Speed entry has particles disabled and the icon enabled.
