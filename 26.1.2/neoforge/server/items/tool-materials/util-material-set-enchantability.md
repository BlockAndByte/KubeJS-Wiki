---
title: Set enchantability on an iron material copy
topic_id: core.server.util-material-set-enchantability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-material-set-enchantability.example
section: Server scripts
related:
  - core.server.util-material-enchantability
  - core.server.util-tier-set-enchantability
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `iron.enchantmentValue = 18`, then read `iron.enchantmentValue` back on a local copy of the iron material.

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
	iron.enchantmentValue = 18
	console.info('util-material-set-enchantability ' + iron.enchantmentValue)
})
```

## What it does

Sets the enchantment value of a local material copy to `18`. The script leaves registered items unchanged.
