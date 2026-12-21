---
title: Set the repair tag on an iron material copy
topic_id: core.server.util-material-set-repair
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-set-repair.example
section: Server scripts
related:
  - core.server.util-material-repair
  - core.server.util-tier-set-repair
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `iron.repairItemsTag = 'minecraft:planks'`, then read `iron.repairItemsTag` back on a local copy of the iron material.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the ItemToolMaterials Java class.
	const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
	// Load the MutableToolMaterial Java class.
	const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
	// Create the iron object used below.
	const iron = new MutableToolMaterial(Materials.wrap('iron'))
	iron.repairItemsTag = 'minecraft:planks'
	console.info('util-material-set-repair ' + iron.repairItemsTag)
})
```

## What it does

Sets the repair item tag of a local material copy to `minecraft:planks`. The script leaves registered items unchanged.
