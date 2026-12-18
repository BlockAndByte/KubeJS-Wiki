---
title: Read iron tier repair
topic_id: core.server.util-tier-repair
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-tier-repair.example
section: Server scripts
related:
  - core.server.util-tier-durability
  - core.server.util-tier-enchantability
  - core.server.util-tier-speed
  - core.startup.register-a-tool-tier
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
	console.info('util-tier-repair ' + iron.repairItemsTag)
})
```

## What it does

The iron tier copy reports `minecraft:iron_tool_materials` for its repair item tag.
