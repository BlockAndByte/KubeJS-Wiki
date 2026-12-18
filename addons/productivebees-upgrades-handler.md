---
layout: wiki
title: "Edit a hive upgrade list"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Add a diamond to the valid upgrade list for a vanilla beehive event.

```javascript
// Add a diamond to the valid upgrade list for a vanilla beehive event.
ProductiveBeesEvents.validUpgrades(event => {
	if (event.blockId !== 'minecraft:beehive') return
	// Add the item ID to the event list.
	event.add('minecraft:diamond')
	console.info('Diamond listed ' + event.validUpgradeIds.contains('minecraft:diamond'))
})
```

## What it does

The event list contained the diamond after manual dispatch. This does not give the diamond an upgrade effect or establish that vanilla hives trigger the event.
