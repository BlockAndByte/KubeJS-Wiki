---
title: Read a stack with a string reader
topic_id: core.server.stack-item-reader
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-item-reader.example
section: Server scripts
related:
  - core.server.stack-item-parser
  - core.server.stack-item-json
  - core.server.stack-first
  - core.server.stack-identity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Item.read(ops, new Reader('minecraft:diamond_hoe'))` Operations, reader.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the NbtOps Java class.
	const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	console.info(
		// Operations, reader.
		'stack-item-reader ' + Item.read(ops, new Reader('minecraft:diamond_hoe')).orThrow.id
	)
})
```

## What it does

The reader consumes a diamond hoe ID and returns a stack with that ID.
