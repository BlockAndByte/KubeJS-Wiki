---
layout: wiki
title: "Disable block suffocation"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_suffocation with the settings below.
	event.create('kubejs:block_suffocation').suffocating(false)
})
```

## What it does

The default state returns `false` for the suffocation check.
