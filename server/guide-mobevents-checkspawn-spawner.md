---
layout: wiki
title: "Inspect the spawner wrapper"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info(
		'Inspect the spawner wrapper (checkspawn spawner) = ' + (event.getSpawner() == null)
	)
})

// Handle EntityEvents.checkSpawn with the callback below.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info(
		'Inspect the spawner wrapper (checkspawn block null) = ' +
			(event.getSpawner().block() == null)
	)
})

// Handle EntityEvents.checkSpawn with the callback below.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info(
		'Inspect the spawner wrapper (checkspawn entity null) = ' +
			(event.getSpawner().entity() == null)
	)
})
```

## What it does

For a command spawn, the wrapper existed even though its block and entity were both absent. The log showed `false`, `true` and `true`.
