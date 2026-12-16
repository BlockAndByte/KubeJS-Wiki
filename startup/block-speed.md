---
layout: wiki
title: "Set a movement speed factor"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_speed with the settings below.
	event.create('kubejs:block_speed').speedFactor(0.65)
})
```

## What it does

Sets the block’s movement speed factor to approximately 0.65.
