---
layout: wiki
title: "Detect a position without a hive"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Read the block at the feet of a player standing in open air.

```javascript
// Ask for the bee count when a player joins.
PlayerEvents.loggedIn(event => {
	// Read the position occupied by the player.
	const position = event.player.blockPosition()
	console.info('Hive count at feet ' + ProductiveBees.getHiveBeeCount(event.player.level, position))
})
```

## What it does

A position with no block entity returned minus one. Do not interpret that result as a hive containing zero bees.
