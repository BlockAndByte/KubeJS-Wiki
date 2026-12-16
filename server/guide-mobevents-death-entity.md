---
layout: wiki
title: "Read the entity type on death"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Read the server log when a cow dies.

```javascript
// Handle EntityEvents.death with the callback below.
EntityEvents.death('minecraft:cow', event => {
	console.info('Read the entity type on death = ' + event.getEntity().getType().toString())
})
```

## What it does

The event is filtered to a cow. The log prints `minecraft:cow`.
