---
title: Register a larger essentia jar
topic_id: addon.kubejs-thaumaturge.thaumaturge-jar-capacity
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - startup_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-jar-capacity.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Register a jar with room for 500 units of essentia. Restart the game after saving the startup script.

```javascript
// Register a custom jar block.
StartupEvents.registry('block', event => {
	// Set its capacity and choose the three surface textures.
	event.create('kubejs:large_jar', 'thaumaturge:jar')
		.capacity(500)
		.sideTexture('minecraft:block/glass')
		.topTexture('minecraft:block/iron_block')
		.bottomTexture('minecraft:block/stone')
})
```

## What it does

The registered block reports a capacity of 500 and stores the selected side, top and bottom texture IDs.
