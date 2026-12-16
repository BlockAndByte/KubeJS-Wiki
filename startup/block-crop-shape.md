---
layout: wiki
title: "Set a crop outline"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_shape with the settings below.
	event
		.create('kubejs:block_crop_shape', 'crop')
		.age(3, shapes => shapes.shape(0, 0, 0, 0, 16, 4, 16))
})
```

## What it does

At age zero the outline reaches 4 of 16 units, a quarter of a block.
