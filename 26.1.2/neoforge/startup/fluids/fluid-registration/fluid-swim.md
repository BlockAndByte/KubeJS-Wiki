---
title: Disable swimming
topic_id: core.startup.fluid-swim
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-swim.example
section: Startup scripts
related:
  - core.startup.fluid-drown
  - core.startup.fluid-push
  - core.startup.fluid-boat
  - core.startup.fluid-extinguish
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.type(type => type.canSwim(false))`.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_swim with the settings below.
	event.create('kubejs:fluid_swim').type(type => type.canSwim(false))
})
```

## What it does

The swimming check returns `false`.
