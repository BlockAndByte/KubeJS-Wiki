---
layout: wiki
title: "Set a fall distance modifier"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_fall with the settings below.
	event.create('kubejs:fluid_fall').type(type => type.fallDistanceModifier(0.25))
})
```

## What it does

The fluid type reports a fall distance modifier of `0.25`.
