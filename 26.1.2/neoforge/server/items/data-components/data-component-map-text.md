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

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the DataComponentWrapper Java class.
	const Components = Java.loadClass('dev.latvian.mods.kubejs.component.DataComponentWrapper')
	// Load the NbtOps Java class.
	const ops = Java.loadClass('net.minecraft.nbt.NbtOps').INSTANCE
	// Load the StringBuilder Java class.
	const Builder = Java.loadClass('java.lang.StringBuilder')
	console.info(
		'data-component-map-text ' +
			// Builder, ops, map.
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
