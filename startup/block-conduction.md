---
layout: wiki
title: "Disable redstone conduction"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_conduction with the settings below.
	event.create('kubejs:block_conduction').redstoneConductor(false)
})
```

## What it does

The default state returns `false` for redstone conduction.
