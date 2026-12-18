---
title: Make a fluid emit light
topic_id: core.startup.fluid-light
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-light.example
section: Startup scripts
related:
  - core.startup.fluid-extinguish
  - core.startup.fluid-hydrate
  - core.startup.fluid-motion
  - core.startup.fluid-fall
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_light with the settings below.
	event.create('kubejs:fluid_light').type(type => type.lightLevel(9))
})
```

## What it does

The fluid type reports light level 9.
