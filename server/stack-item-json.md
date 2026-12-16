---
layout: wiki
title: "Parse an item stack from JSON"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the NbtOps Java class.
	const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
	console.info(
		'stack-item-json ' +
			Item.parseJson(ops, { id: 'minecraft:diamond', count: 2 }).getOrThrow().getCount()
	)
})
```

## What it does

The JSON object becomes a stack containing two diamonds.
