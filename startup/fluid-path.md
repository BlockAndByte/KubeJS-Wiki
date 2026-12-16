---
layout: wiki
title: "Set a fluid path type"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_path with the settings below.
	event.create('kubejs:fluid_path').type(type => type.pathType('water'))
})
```

## What it does

The fluid state reports `WATER` for the path type.
