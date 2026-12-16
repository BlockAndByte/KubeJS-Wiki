---
layout: wiki
title: "Read tag keys for oak planks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const obj = Item.of('minecraft:oak_planks').getItem()
	console.info('Read tag keys for oak planks = ' + (obj.getTagKeys().size() > 0))
})
```

## What it does

The returned list contains at least one tag key. The exact size depends on the pack.
