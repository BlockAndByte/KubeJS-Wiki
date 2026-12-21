---
title: Set the level decrease
topic_id: core.startup.fluid-decrease
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-decrease.example
section: Startup scripts
related:
  - core.startup.fluid-slope
  - core.startup.fluid-type-textures
  - core.startup.fluid-bucket
  - core.startup.fluid-block
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.levelDecreasePerBlock(2)`.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_decrease with the settings below.
	event.create('kubejs:fluid_decrease').levelDecreasePerBlock(2)
})
```

## What it does

The registered fluid reports a level decrease of two per block.
