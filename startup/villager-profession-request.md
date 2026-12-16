---
layout: wiki
title: "Set villager requested items"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('villager_profession', event => {
	// Register kubejs:villager_profession_request with the settings below.
	event
		.create('kubejs:villager_profession_request')
		.poiType('minecraft:farmer')
		.requestedItems(['minecraft:carrot'])
})
```

## What it does

The profession’s requested item list contains the vanilla carrot.
