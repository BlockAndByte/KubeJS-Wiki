---
layout: wiki
title: "Change a copied iron tier repair"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the ItemToolMaterials Java class.
	const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
	// Load the MutableToolTier Java class.
	const MutableToolTier = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolTier')
	// Create the iron object used below.
	const iron = new MutableToolTier(Materials.wrap('iron'))
	iron.setRepairItemsTag('minecraft:planks')
	console.info('util-tier-set-repair ' + iron.getRepairItemsTag())
})
```

## What it does

Sets the repair item tag of a local tier copy to `minecraft:planks`. The script leaves registered items unchanged.
