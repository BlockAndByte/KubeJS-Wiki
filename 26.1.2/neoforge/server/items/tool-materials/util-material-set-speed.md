---
title: Set mining speed on an iron material copy
topic_id: core.server.util-material-set-speed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-set-speed.example
section: Server scripts
related:
  - core.server.util-material-speed
  - core.server.util-tier-set-speed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `iron.speed = 7.5`, then read `iron.speed` back on a local copy of the iron material.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the ItemToolMaterials Java class.
	const Materials = Java.loadClass('dev.latvian.mods.kubejs.item.ItemToolMaterials')
	// Load the MutableToolMaterial Java class.
	const MutableToolMaterial = Java.loadClass('dev.latvian.mods.kubejs.item.MutableToolMaterial')
	// Create the iron object used below.
	const iron = new MutableToolMaterial(Materials.wrap('iron'))
	iron.speed = 7.5
	console.info('util-material-set-speed ' + iron.speed)
})
```

## What it does

Sets the mining speed of a local material copy to `7.5`. The script leaves registered items unchanged.
