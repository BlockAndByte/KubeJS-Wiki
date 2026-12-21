---
title: Read the incorrect-blocks tag on an iron material copy
topic_id: core.server.util-material-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-drops.example
section: Server scripts
related:
  - core.server.util-material-set-drops
  - core.server.util-tier-drops
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `iron.incorrectBlocksForDropsTag` on a local copy of the iron material.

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
	console.info('util-material-drops ' + iron.incorrectBlocksForDropsTag)
})
```

## What it does

The iron material copy reports `minecraft:incorrect_for_iron_tool` for its incorrect-blocks tag.
