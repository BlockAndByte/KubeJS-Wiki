---
layout: wiki
title: "Look up a block item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stone = Item.of('minecraft:stone')
	console.info(
		'registry ' +
			stone.getRegistry().getKey(stone.getItem()) +
			' ' +
			stone.asHolder().value() +
			' ' +
			stone.getBlock()
	)
})
```

## What it does

Resolves stone through the registry and holder and reads the corresponding stone block.
