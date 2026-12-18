---
title: Set a secondary villager job site
topic_id: core.startup.villager-profession-secondary
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.villager-profession-secondary.example
section: Startup scripts
related:
  - core.startup.villager-profession-id
  - core.startup.villager-profession-tag
  - core.startup.villager-profession-request
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the villager_profession registry and use the callback to register entries.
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
