---
layout: wiki
title: "Read why a chicken spawned"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info('Read why a chicken spawned = ' + event.getType().name())
})
```

## What it does

The spawn reason was `COMMAND` for a chicken spawned with that reason. Other spawn paths can produce different values.
