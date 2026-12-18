---
layout: wiki
title: "Set farm soul values"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Change the soul data that Ender IO loads for this entity.

```javascript
// Change one Ender IO soul entry when server data loads.
EnderIOEvents.soulData(event => {
	// Set farm soul values for the selected entity.
	event.farm('minecraft:pig', 1.25, 2, 3.5)
	console.info('Updated farm soul data')
})
```

## What it does

The pig farm entry reported 1.25 for bone meal, 2 for seeds and 3.5 for power.
