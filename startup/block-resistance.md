---
layout: wiki
title: "Set blast resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_resistance with the settings below.
	event.create('kubejs:block_resistance').resistance(12)
})
```

## What it does

The registered block reports a blast resistance of 12.
