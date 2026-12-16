---
layout: wiki
title: "Read iron material drops"
section: Server scripts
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
	console.info('util-material-drops ' + iron.getIncorrectBlocksForDropsTag())
})
```

## What it does

The iron material copy reports `minecraft:incorrect_for_iron_tool` for its incorrect-blocks tag.
