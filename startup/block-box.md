---
layout: wiki
title: "Define a half-height shape"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_box with the settings below.
	event.create('kubejs:block_box').box(0, 0, 0, 16, 8, 16)
})
```

## What it does

The box fills the footprint and reaches half a block high. The outline’s maximum Y is 0.5.
