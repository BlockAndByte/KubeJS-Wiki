---
title: Set mining speed on an iron tier copy
topic_id: core.server.util-tier-set-speed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-set-speed.example
section: Server scripts
related:
  - core.server.util-tier-speed
  - core.server.util-material-set-speed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `iron.speed = 7.5`, then read `iron.speed` back on a local copy of the iron tier.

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
	iron.speed = 7.5
	console.info('util-tier-set-speed ' + iron.speed)
})
```

## What it does

Sets the mining speed of a local tier copy to `7.5`. The script leaves registered items unchanged.
