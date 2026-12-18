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

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	// Load the NbtOps Java class.
	const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	console.info(
		'data-component-predicate ' +
			// Registry ops, reader.
			Components.readPredicate(ops, new Reader('[minecraft:damage=4]')).get(
				'minecraft:damage'
			)
	)
})
```

## What it does

The predicate parser reads a damage equality condition with value 4.
