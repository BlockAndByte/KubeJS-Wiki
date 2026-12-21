---
title: Set fluid tick interval
topic_id: core.startup.fluid-tick
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-tick.example
section: Startup scripts
related:
  - core.startup.fluid-rarity
  - core.startup.fluid-temperature
  - core.startup.fluid-viscosity
  - core.startup.fluid-slope
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.tickRate(11)`.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_tick with the settings below.
	event.create('kubejs:fluid_tick').tickRate(11)
})
```

## What it does

The fluid reports a tick delay of 11 ticks.
