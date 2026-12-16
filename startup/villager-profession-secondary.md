---
layout: wiki
title: "Set a secondary villager job site"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('villager_profession', event => {
	// Register kubejs:villager_profession_secondary with the settings below.
	event
		.create('kubejs:villager_profession_secondary')
		.poiType('minecraft:farmer')
		.secondaryPoi(['minecraft:hay_block'])
})
```

## What it does

The profession’s secondary job site set contains a hay bale.
