---
title: Serialize a component map
topic_id: core.server.data-component-map-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-map-text.example
section: Server scripts
related:
  - core.server.stack-reset-components
  - core.server.data-component-type
  - core.server.data-component-patch-text
  - core.server.guide-parts-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Components.mapToString(builder, ops, map)` writes the supplied map into a string builder using NBT operations.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	// Use the shared NBT operations instance.
	const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
	// Load the StringBuilder Java class.
	const Builder = Java.loadClass('java.lang.StringBuilder')
	console.info(
		'data-component-map-text ' +
			// Pass the destination builder, NBT operations and damage map.
			Components.mapToString(
				new Builder(),
				ops,
				Components.mapOf({ 'minecraft:damage': 4 })
			).toString()
	)
})
```

## What it does

The map serializes as `[damage=4]`.
