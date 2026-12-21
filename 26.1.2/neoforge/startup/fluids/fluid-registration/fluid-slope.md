---
title: Set slope search distance
topic_id: core.startup.fluid-slope
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-slope.example
section: Startup scripts
related:
  - core.startup.fluid-tick
  - core.startup.fluid-viscosity
  - core.startup.fluid-type-textures
  - core.startup.fluid-decrease
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.slopeFindDistance(6)`.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_slope with the settings below.
	event.create('kubejs:fluid_slope').slopeFindDistance(6)
})
```

## What it does

The registered fluid reports a slope search distance of six blocks.
