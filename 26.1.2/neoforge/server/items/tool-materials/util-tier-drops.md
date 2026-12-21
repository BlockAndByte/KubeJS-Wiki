---
title: Read the incorrect-blocks tag on an iron tier copy
topic_id: core.server.util-tier-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-drops.example
section: Server scripts
related:
  - core.server.util-tier-set-drops
  - core.server.util-material-drops
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `iron.incorrectBlocksForDropsTag` on a local copy of the iron tier.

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
	console.info('util-tier-drops ' + iron.incorrectBlocksForDropsTag)
})
```

## What it does

The iron tier copy reports `minecraft:incorrect_for_iron_tool` for its incorrect-blocks tag.
