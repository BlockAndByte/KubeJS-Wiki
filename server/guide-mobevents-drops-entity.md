---
layout: wiki
title: "Read the entity type during loot drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

```javascript
// Handle EntityEvents.drops with the callback below.
EntityEvents.drops('minecraft:cow', event => {
	console.info(
		'Read the entity type during loot drops = ' + event.getEntity().getType().toString()
	)
})
```

## What it does

The event is filtered to a cow. The log prints `minecraft:cow`.
