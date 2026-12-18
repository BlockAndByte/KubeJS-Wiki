---
title: Serialize a component patch
topic_id: core.server.data-component-patch-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-component-patch-text.example
section: Server scripts
related:
  - core.server.data-component-type
  - core.server.data-component-map-text
  - core.server.guide-parts-map
  - core.server.guide-parts-sound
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
		'data-component-patch-text ' +
			// Builder, ops, patch.
			Components.patchToString(
				new Builder(),
				ops,
				Components.patchOf({ 'minecraft:damage': 4 })
			).toString()
	)
})
```

## What it does

The patch serializes as `[damage=4]`.
