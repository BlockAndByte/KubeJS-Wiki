---
title: Read durability on an iron tier copy (uses)
topic_id: core.server.util-tier-durability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-durability.example
section: Server scripts
related:
  - core.server.util-tier-set-durability
  - core.server.util-material-durability
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `uses` on a `MutableToolTier`. For a `MutableToolMaterial`, use [`durability`](util-material-durability.md). Read the result in the server log.

## Syntax

Read `iron.uses` on a local copy of the iron tier.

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
	console.info('util-tier-durability ' + iron.uses)
})
```

## What it does

The iron tier copy reports `250` for its durability.
