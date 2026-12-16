---
layout: wiki
title: "Read a spawn check’s block"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info('Read a spawn checks block = ' + (event.getBlock() != null))
})
```

## What it does

The event supplied a block at the spawn position. This can exist even when the spawner wrapper has no block.
