---
layout: wiki
title: "Change a copied iron material drops"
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
	iron.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool')
	console.info('util-material-set-drops ' + iron.getIncorrectBlocksForDropsTag())
})
```

## What it does

Sets the incorrect-blocks tag of a local material copy to `minecraft:incorrect_for_wooden_tool`. The script leaves registered items unchanged.
