---
layout: wiki
title: "Limit a solar soul to nighttime"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Change the soul data that Ender IO loads for this entity.

```javascript
// Change one Ender IO soul entry when server data loads.
EnderIOEvents.soulData(event => {
	// Limit a solar soul to nighttime for the selected entity.
	event.solar('minecraft:cow', false, true, 'minecraft:overworld')
	console.info('Updated solar soul data')
})
```

## What it does

The cow solar entry allowed nighttime, disabled daytime and specified the Overworld.
