---
title: Read iron material repair
topic_id: core.server.util-material-repair
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-repair.example
section: Server scripts
related:
  - core.server.util-material-durability
  - core.server.util-material-enchantability
  - core.server.util-material-speed
  - core.server.util-tier-drops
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
	console.info('util-material-repair ' + iron.repairItemsTag)
})
```

## What it does

The iron material copy reports `minecraft:iron_tool_materials` for its repair item tag.
