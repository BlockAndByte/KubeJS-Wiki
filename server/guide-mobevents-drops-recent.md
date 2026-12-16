---
layout: wiki
title: "Check the recent hit flag for drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

```javascript
// Handle EntityEvents.drops with the callback below.
EntityEvents.drops('minecraft:cow', event => {
	console.info('Check the recent hit flag for drops = ' + event.isRecentlyHit())
})
```

## What it does

The cow’s drops event returned `false` for generic damage without a player hit.
