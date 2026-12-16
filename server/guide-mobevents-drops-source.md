---
layout: wiki
title: "Read the damage type during loot drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

```javascript
// Handle EntityEvents.drops with the callback below.
EntityEvents.drops('minecraft:cow', event => {
	console.info('Read the damage type during loot drops = ' + event.getSource().getType())
})
```

## What it does

The source reported `generic` for generic damage. Other sources can return different type IDs.
