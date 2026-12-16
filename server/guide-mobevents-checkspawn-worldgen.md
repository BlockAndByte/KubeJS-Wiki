---
layout: wiki
title: "Read the spawner’s world generation flag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info('Read the spawners world generation flag = ' + event.getSpawner().isWorldgen())
})
```

## What it does

The wrapper returned `true` even for a command spawn. Read the [spawn reason](guide-mobevents-checkspawn-reason.md) to distinguish the cause.
