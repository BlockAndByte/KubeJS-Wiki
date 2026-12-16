---
layout: wiki
title: "Read the entity during a spawn check"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info('Read the entity during a spawn check = ' + event.getEntity().getType().toString())
})
```

## What it does

The chicken spawn check logs `minecraft:chicken`.
