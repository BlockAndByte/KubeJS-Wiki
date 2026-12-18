---
title: Change a copied iron material durability
topic_id: core.server.util-material-set-durability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-set-durability.example
section: Server scripts
related:
  - core.server.util-material-set-drops
  - core.server.util-material-set-enchantability
  - core.server.util-material-set-repair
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
	iron.durability = 475
	console.info('util-material-set-durability ' + iron.durability)
})
```

## What it does

Sets the durability of a local material copy to `475`. The script leaves registered items unchanged.
