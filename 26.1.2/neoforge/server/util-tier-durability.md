---
title: Read iron tier durability
topic_id: core.server.util-tier-durability
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-durability.example
section: Server scripts
related:
  - core.server.util-material-speed
  - core.server.util-tier-drops
  - core.server.util-tier-enchantability
  - core.server.util-tier-repair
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
	console.info('util-tier-durability ' + iron.uses)
})
```

## What it does

The iron tier copy reports `250` for its durability.
