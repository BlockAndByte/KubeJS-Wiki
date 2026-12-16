---
layout: wiki
title: "Read the damage type on death"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Read the server log when a cow dies.

```javascript
// Handle EntityEvents.death with the callback below.
EntityEvents.death('minecraft:cow', event => {
	console.info('Read the damage type on death = ' + event.getSource().getType())
})
```

## What it does

The source reported `generic` for generic damage. Other sources can return different type IDs.
