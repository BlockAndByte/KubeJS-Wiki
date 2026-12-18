---
layout: wiki
title: "Set spawner soul power"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Change the soul data that Ender IO loads for this entity.

```javascript
// Change one Ender IO soul entry when server data loads.
EnderIOEvents.soulData(event => {
	// Set spawner soul power for the selected entity.
	event.spawner('minecraft:cow', 175)
	console.info('Updated spawner soul data')
})
```

## What it does

The spawner soul entry for cows reported a power value of 175.
