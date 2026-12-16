---
layout: wiki
title: "Disable drowning"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_drown with the settings below.
	event.create('kubejs:fluid_drown').type(type => type.canDrown(false))
})
```

## What it does

The drowning check returns `false`.
