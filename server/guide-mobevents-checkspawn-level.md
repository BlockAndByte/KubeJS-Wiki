---
layout: wiki
title: "Compare a spawn event’s level with the entity’s level"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info(
		'Compare a spawn events level with the entitys level = ' +
			(event.getLevel() == event.getEntity().level)
	)
})
```

## What it does

The two level references matched for the chicken.
