---
title: Set the repair tag on an iron tier copy
topic_id: core.server.util-tier-set-repair
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-set-repair.example
section: Server scripts
related:
  - core.server.util-tier-repair
  - core.server.util-material-set-repair
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `iron.repairItemsTag = 'minecraft:planks'`, then read `iron.repairItemsTag` back on a local copy of the iron tier.

## Example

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
