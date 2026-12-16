---
layout: wiki
title: "Set fluid tick interval"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_tick with the settings below.
	event.create('kubejs:fluid_tick').tickRate(11)
})
```

## What it does

The fluid reports a tick delay of 11 ticks.
