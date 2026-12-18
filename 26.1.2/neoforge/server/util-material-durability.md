---
title: Read iron material durability
topic_id: core.server.util-material-durability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-durability.example
section: Server scripts
related:
  - core.server.compare-damage-bonuses
  - core.server.util-material-drops
  - core.server.util-material-enchantability
  - core.server.util-material-repair
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the ItemToolMaterials Java class.
	const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
	// Load the MutableToolMaterial Java class.
	const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
	// Create the iron object used below.
	const iron = new MutableToolMaterial(Materials.wrap('iron'))
	console.info('util-material-durability ' + iron.durability)
})
```

## What it does

The iron material copy reports `250` for its durability.
