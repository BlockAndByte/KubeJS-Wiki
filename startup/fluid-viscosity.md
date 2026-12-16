---
layout: wiki
title: "Set fluid viscosity"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_viscosity with the settings below.
	event.create('kubejs:fluid_viscosity').type(type => type.viscosity(2000))
})
```

## What it does

Sets the registered fluid type’s viscosity to 2000.
