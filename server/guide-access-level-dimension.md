---
layout: wiki
title: "Confirm the loaded level is the Overworld"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log when the Overworld loads. A world can load more than once.

```javascript
// Run this example after the server loads.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info(
		'Confirm the loaded level is the Overworld = ' +
			(event.getLevel() == event.getServer().overworld())
	)
})
```

## What it does

Compares the callback’s level with the server’s Overworld instance. They matched.
