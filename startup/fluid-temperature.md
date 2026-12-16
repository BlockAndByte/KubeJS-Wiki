---
layout: wiki
title: "Set fluid temperature"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_temperature with the settings below.
	event.create('kubejs:fluid_temperature').type(type => type.temperature(330))
})
```

## What it does

Sets the registered fluid type’s temperature to 330.
