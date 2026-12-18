---
title: Set fluid viscosity
topic_id: core.startup.fluid-viscosity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-viscosity.example
section: Startup scripts
related:
  - core.startup.fluid-temperature
  - core.startup.fluid-tick
  - core.startup.fluid-slope
  - core.startup.fluid-type-textures
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_viscosity with the settings below.
	event.create('kubejs:fluid_viscosity').type(type => type.viscosity(2000))
})
```

## What it does

Sets the registered fluid type’s viscosity to 2000.
