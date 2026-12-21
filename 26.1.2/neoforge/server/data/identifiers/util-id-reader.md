---
title: Read an identifier from a string reader
topic_id: core.server.util-id-reader
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-reader.example
section: Server scripts
related:
  - core.server.util-id-url
  - core.server.util-id-default
  - core.server.util-id-namespace
  - core.server.util-id-path
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`ID.read(new Reader('minecraft:diamond_hoe'))`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	console.info(
		'util-id-reader ' + ID.read(new Reader('minecraft:diamond_hoe')).orThrow.toString()
	)
})
```

## What it does

The parsed result unwraps to `minecraft:diamond_hoe`.
