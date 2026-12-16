---
layout: wiki
title: "Choose a villager work sound"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('villager_profession', event => {
	// Register kubejs:villager_profession_sound with the settings below.
	event
		.create('kubejs:villager_profession_sound')
		.poiType('minecraft:farmer')
		.workSound('minecraft:block.anvil.use')
})
```

## What it does

The profession uses the `minecraft:block.anvil.use` sound event for work.
