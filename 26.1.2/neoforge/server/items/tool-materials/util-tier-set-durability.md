---
title: Set durability on an iron tier copy (uses)
topic_id: core.server.util-tier-set-durability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-set-durability.example
section: Server scripts
related:
  - core.server.util-tier-durability
  - core.server.util-material-set-durability
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `uses` on a `MutableToolTier`. For a `MutableToolMaterial`, use [`durability`](util-material-set-durability.md). Read the result in the server log.

## Syntax

Set `iron.uses = 475`, then read `iron.uses` back on a local copy of the iron tier.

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
	iron.uses = 475
	console.info('util-tier-set-durability ' + iron.uses)
})
```

## What it does

Sets the durability of a local tier copy to `475`. The script leaves registered items unchanged.
