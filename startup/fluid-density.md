---
layout: wiki
title: "Set fluid density"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_density with the settings below.
	event.create('kubejs:fluid_density').type(type => type.density(1400))
})
```

## What it does

Sets the registered fluid type’s density to 1400.
