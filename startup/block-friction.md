---
layout: wiki
title: "Set block friction"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_friction with the settings below.
	event.create('kubejs:block_friction').slipperiness(0.93)
})
```

## What it does

Sets the block’s friction to approximately 0.93. The default block measured 0.6.
