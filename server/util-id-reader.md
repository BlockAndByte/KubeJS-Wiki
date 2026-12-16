---
layout: wiki
title: "Read an identifier from a string reader"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	console.info(
		'util-id-reader ' + ID.read(new Reader('minecraft:diamond_hoe')).getOrThrow().toString()
	)
})
```

## What it does

The parsed result unwraps to `minecraft:diamond_hoe`.
