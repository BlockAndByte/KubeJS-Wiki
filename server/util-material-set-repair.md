---
layout: wiki
title: "Change a copied iron material repair"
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
	iron.setRepairItemsTag('minecraft:planks')
	console.info('util-material-set-repair ' + iron.getRepairItemsTag())
})
```

## What it does

Sets the repair item tag of a local material copy to `minecraft:planks`. The script leaves registered items unchanged.
