---
title: Disable drowning
topic_id: core.startup.fluid-drown
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-drown.example
section: Startup scripts
related:
  - core.startup.fluid-source
  - core.startup.fluid-description
  - core.startup.fluid-push
  - core.startup.fluid-swim
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.type(type => type.canDrown(false))`.

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_drown with the settings below.
	event.create('kubejs:fluid_drown').type(type => type.canDrown(false))
})
```

## What it does

The drowning check returns `false`.
