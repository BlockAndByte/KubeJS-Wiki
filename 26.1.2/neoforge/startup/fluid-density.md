---
title: Set fluid density
topic_id: core.startup.fluid-density
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-density.example
section: Startup scripts
related:
  - core.startup.fluid-adjacent
  - core.startup.fluid-resistance
  - core.startup.fluid-rarity
  - core.startup.fluid-temperature
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_density with the settings below.
	event.create('kubejs:fluid_density').type(type => type.density(1400))
})
```

## What it does

Sets the registered fluid type’s density to 1400.
