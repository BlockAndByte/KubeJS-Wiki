---
title: Set enchantability on an iron tier copy
topic_id: core.server.util-tier-set-enchantability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-set-enchantability.example
section: Server scripts
related:
  - core.server.util-tier-enchantability
  - core.server.util-material-set-enchantability
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `iron.enchantmentValue = 18`, then read `iron.enchantmentValue` back on a local copy of the iron tier.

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
	iron.enchantmentValue = 18
	console.info('util-tier-set-enchantability ' + iron.enchantmentValue)
})
```

## What it does

Sets the enchantment value of a local tier copy to `18`. The script leaves registered items unchanged.
