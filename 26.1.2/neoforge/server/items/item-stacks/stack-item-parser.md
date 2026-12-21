---
title: Parse a stack string
topic_id: core.server.stack-item-parser
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-item-parser.example
section: Server scripts
related:
  - core.server.stack-name
  - core.server.stack-glint
  - core.server.stack-item-json
  - core.server.stack-item-reader
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Item.parseString(ops, '2x minecraft:diamond')` Operations, value.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the NbtOps Java class.
	const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
	console.info(
		// Operations, value.
		'stack-item-parser ' + Item.parseString(ops, '2x minecraft:diamond').orThrow.getCount()
	)
})
```

## What it does

Parses `2x minecraft:diamond` into a stack containing two diamonds.
