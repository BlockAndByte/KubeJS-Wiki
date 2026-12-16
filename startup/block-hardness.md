---
layout: wiki
title: "Set block hardness"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hardness with the settings below.
	event.create('kubejs:block_hardness').hardness(4.5)
})
```

## What it does

Sets the default state’s destroy speed (hardness) to 4.5.
