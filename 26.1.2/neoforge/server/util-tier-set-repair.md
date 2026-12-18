---
title: Change a copied iron tier repair
topic_id: core.server.util-tier-set-repair
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-set-repair.example
section: Server scripts
related:
  - core.server.util-tier-set-durability
  - core.server.util-tier-set-enchantability
  - core.server.util-tier-set-speed
  - core.server.util-tier-set-drops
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
	iron.repairItemsTag = 'minecraft:planks'
	console.info('util-tier-set-repair ' + iron.repairItemsTag)
})
```

## What it does

Sets the repair item tag of a local tier copy to `minecraft:planks`. The script leaves registered items unchanged.
