---
title: Read the repair tag on an iron tier copy
topic_id: core.server.util-tier-repair
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-repair.example
section: Server scripts
related:
  - core.server.util-tier-set-repair
  - core.server.util-material-repair
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `iron.repairItemsTag` on a local copy of the iron tier.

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
	console.info('util-tier-repair ' + iron.repairItemsTag)
})
```

## What it does

The iron tier copy reports `minecraft:iron_tool_materials` for its repair item tag.
