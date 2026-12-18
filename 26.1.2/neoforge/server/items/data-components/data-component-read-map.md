---
title: Read a bracketed component map
topic_id: core.server.data-component-read-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-read-map.example
section: Server scripts
related:
  - core.server.data-component-visual
  - core.server.data-component-read-type
  - core.server.data-component-read-patch
  - core.server.data-component-predicate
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
		'data-component-read-map ' +
			// Registry ops, reader.
			Components.readMap(ops, new Reader('[minecraft:damage=4]')).get('minecraft:damage')
	)
})
```

## What it does

The map parser accepts a bracketed damage assignment. The stored damage is 4.
