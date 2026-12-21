---
title: Read a component equality predicate
topic_id: core.server.data-component-predicate
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-predicate.example
section: Server scripts
related:
  - core.server.data-component-read-map
  - core.server.data-component-read-patch
  - core.server.read-item-name-component
  - core.server.guide-parts-read
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Components.readPredicate(ops, new Reader('[minecraft:damage=4]'))` Supply NBT operations and a reader containing the bracketed component expression.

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
		'data-component-predicate ' +
			// Supply NBT operations and a reader containing the bracketed component expression.
			Components.readPredicate(ops, new Reader('[minecraft:damage=4]')).get(
				'minecraft:damage'
			)
	)
})
```

## What it does

The predicate parser reads a damage equality condition with value 4.
