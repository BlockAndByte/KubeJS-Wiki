---
title: Set the incorrect-blocks tag on an iron material copy
topic_id: core.server.util-material-set-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-set-drops.example
section: Server scripts
related:
  - core.server.util-material-drops
  - core.server.util-tier-set-drops
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `iron.incorrectBlocksForDropsTag = 'minecraft:incorrect_for_wooden_tool'`, then read `iron.incorrectBlocksForDropsTag` back on a local copy of the iron material.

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
	iron.incorrectBlocksForDropsTag = 'minecraft:incorrect_for_wooden_tool'
	console.info('util-material-set-drops ' + iron.incorrectBlocksForDropsTag)
})
```

## What it does

Sets the incorrect-blocks tag of a local material copy to `minecraft:incorrect_for_wooden_tool`. The script leaves registered items unchanged.
