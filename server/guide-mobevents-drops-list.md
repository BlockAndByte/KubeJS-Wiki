---
layout: wiki
title: "Get the entity drop list"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

```javascript
// Handle EntityEvents.drops with the callback below.
EntityEvents.drops('minecraft:cow', event => {
	console.info('Get the entity drop list = ' + (event.getDrops() != null))
})
```

## What it does

Checks that the drops callback supplies a list. The result confirms the list exists even if its contents vary.
