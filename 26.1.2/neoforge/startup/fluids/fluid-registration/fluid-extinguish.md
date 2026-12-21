---
title: Enable extinguishing
topic_id: core.startup.fluid-extinguish
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-extinguish.example
section: Startup scripts
related:
  - core.startup.fluid-swim
  - core.startup.fluid-boat
  - core.startup.fluid-hydrate
  - core.startup.fluid-light
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.type(type => type.canExtinguish(true))`.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_extinguish with the settings below.
	event.create('kubejs:fluid_extinguish').type(type => type.canExtinguish(true))
})
```

## What it does

The extinguishing check returns `true`.
