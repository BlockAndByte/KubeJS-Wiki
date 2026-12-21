---
title: Enable hydration
topic_id: core.startup.fluid-hydrate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-hydrate.example
section: Startup scripts
related:
  - core.startup.fluid-boat
  - core.startup.fluid-extinguish
  - core.startup.fluid-light
  - core.startup.fluid-motion
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.type(type => type.canHydrate(true))`.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_hydrate with the settings below.
	event.create('kubejs:fluid_hydrate').type(type => type.canHydrate(true))
})
```

## What it does

The hydration check accepts the new fluid stack.
