---
title: Choose a villager work sound
topic_id: core.startup.villager-profession-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.villager-profession-sound.example
section: Startup scripts
related:
  - core.startup.point-of-interest-type-states
  - core.startup.point-of-interest-type-limits
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the villager_profession registry and use the callback to register entries.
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
