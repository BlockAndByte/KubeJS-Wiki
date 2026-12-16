---
layout: wiki
title: "Disable swimming"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_swim with the settings below.
	event.create('kubejs:fluid_swim').type(type => type.canSwim(false))
})
```

## What it does

The swimming check returns `false`.
