---
layout: wiki
title: "Set spawn egg data"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:cow_spawn_egg', item => {
		item.setEntityData({ id: 'minecraft:cow', Age: -100 })
	})
})
```

## What it does

The cow spawn egg stores `Age` as −100 in its entity data. The test inspected the component without spawning a cow.
