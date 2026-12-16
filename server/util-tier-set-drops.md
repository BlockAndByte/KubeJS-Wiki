---
layout: wiki
title: "Change a copied iron tier drops"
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
	iron.setIncorrectBlocksForDropsTag('minecraft:incorrect_for_wooden_tool')
	console.info('util-tier-set-drops ' + iron.getIncorrectBlocksForDropsTag())
})
```

## What it does

Sets the incorrect-blocks tag of a local tier copy to `minecraft:incorrect_for_wooden_tool`. The script leaves registered items unchanged.
