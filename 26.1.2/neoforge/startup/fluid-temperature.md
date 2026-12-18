---
title: Set fluid temperature
topic_id: core.startup.fluid-temperature
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-temperature.example
section: Startup scripts
related:
  - core.startup.fluid-density
  - core.startup.fluid-rarity
  - core.startup.fluid-tick
  - core.startup.fluid-viscosity
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_temperature with the settings below.
	event.create('kubejs:fluid_temperature').type(type => type.temperature(330))
})
```

## What it does

Sets the registered fluid type’s temperature to 330.
