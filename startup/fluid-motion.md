---
layout: wiki
title: "Scale fluid motion"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_motion with the settings below.
	event.create('kubejs:fluid_motion').type(type => type.motionScale(0.03))
})
```

## What it does

The motion scale query returns `0.03`.
