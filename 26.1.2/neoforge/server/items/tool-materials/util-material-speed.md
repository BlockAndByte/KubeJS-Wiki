---
title: Read mining speed on an iron material copy
topic_id: core.server.util-material-speed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-speed.example
section: Server scripts
related:
  - core.server.util-material-set-speed
  - core.server.util-tier-speed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `iron.speed` on a local copy of the iron material.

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
	console.info('util-material-speed ' + iron.speed)
})
```

## What it does

The iron material copy reports `6` for its mining speed.
