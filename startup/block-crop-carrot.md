---
layout: wiki
title: "Use carrot crop outlines"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_carrot with the settings below.
	event.create('kubejs:block_crop_carrot', 'crop').age(7, shapes => shapes.carrot())
})
```

## What it does

The carrot outline starts at 2 of 16 units high and reaches 9 of 16 at the final age.
