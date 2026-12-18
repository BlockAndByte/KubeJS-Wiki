---
title: Change a copied iron tier enchantability
topic_id: core.server.util-tier-set-enchantability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-set-enchantability.example
section: Server scripts
related:
  - core.server.util-tier-set-drops
  - core.server.util-tier-set-durability
  - core.server.util-tier-set-repair
  - core.server.util-tier-set-speed
---

**Folder** [`kubejs/server_scripts/`](index.md)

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
