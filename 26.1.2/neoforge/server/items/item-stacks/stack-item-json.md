---
title: Parse an item stack from JSON
topic_id: core.server.stack-item-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-item-json.example
section: Server scripts
related:
  - core.server.stack-glint
  - core.server.stack-item-parser
  - core.server.stack-item-reader
  - core.server.stack-first
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Item.parseJson(ops, { id: 'minecraft:diamond', count: 2 })` Operations, value.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the NbtOps Java class.
	const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
	console.info(
		'stack-item-json ' +
			// Operations, value.
			Item.parseJson(ops, { id: 'minecraft:diamond', count: 2 }).orThrow.getCount()
	)
})
```

## What it does

The JSON object becomes a stack containing two diamonds.
