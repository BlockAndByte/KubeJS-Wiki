---
title: Read enchantability on an iron material copy
topic_id: core.server.util-material-enchantability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-enchantability.example
section: Server scripts
related:
  - core.server.util-material-set-enchantability
  - core.server.util-tier-enchantability
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Read `iron.enchantmentValue` on a local copy of the iron material.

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
	console.info('util-material-enchantability ' + iron.enchantmentValue)
})
```

## What it does

The iron material copy reports `14` for its enchantment value.
