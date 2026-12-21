---
title: Read a bracketed component patch
topic_id: core.server.data-component-read-patch
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-read-patch.example
section: Server scripts
related:
  - core.server.data-component-read-type
  - core.server.data-component-read-map
  - core.server.data-component-predicate
  - core.server.read-item-name-component
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Components.readPatch(ops, new Reader('[minecraft:damage=4]'))` Supply NBT operations and a reader containing the bracketed component expression.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	// Use the shared NBT operations instance.
	const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	console.info(
		'data-component-read-patch ' +
			// Supply NBT operations and a reader containing the bracketed component expression.
			Components.readPatch(ops, new Reader('[minecraft:damage=4]'))
				.getPatch('minecraft:damage')
				.get()
	)
})
```

## What it does

The parsed patch overrides damage with 4.
