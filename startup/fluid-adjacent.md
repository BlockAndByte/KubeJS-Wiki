---
layout: wiki
title: "Set an adjacent path type"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_adjacent with the settings below.
	event.create('kubejs:fluid_adjacent').type(type => type.adjacentPathType('water'))
})
```

## What it does

The adjacent path type check returns `WATER`.
