---
layout: wiki
title: "Omit seeds from mature crop drops"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_no_seeds with the settings below.
	event.create('kubejs:block_crop_no_seeds', 'crop').crop('minecraft:carrot').noSeeds()
})
```

## What it does

A mature crop dropped one carrot and no seeds. The seed item remains registered.
