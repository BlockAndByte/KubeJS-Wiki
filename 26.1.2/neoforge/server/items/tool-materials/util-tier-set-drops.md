---
title: Set the incorrect-blocks tag on an iron tier copy
topic_id: core.server.util-tier-set-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-set-drops.example
section: Server scripts
related:
  - core.server.util-tier-drops
  - core.server.util-material-set-drops
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `iron.incorrectBlocksForDropsTag = 'minecraft:incorrect_for_wooden_tool'`, then read `iron.incorrectBlocksForDropsTag` back on a local copy of the iron tier.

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
	iron.incorrectBlocksForDropsTag = 'minecraft:incorrect_for_wooden_tool'
	console.info('util-tier-set-drops ' + iron.incorrectBlocksForDropsTag)
})
```

## What it does

Sets the incorrect-blocks tag of a local tier copy to `minecraft:incorrect_for_wooden_tool`. The script leaves registered items unchanged.
