---
title: "Register related soil blocks"
topic_id: addon.kubejs-tfc.register-related-soil-blocks
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.register-related-soil-blocks.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_register-related-soil-blocks.js`. Restart Minecraft.

## Syntax

`event.create(id, "tfc:dirt")` defines the main block. Each chained call accepts a related block ID and a callback. Omit the ID to use a suffix generated from the parent ID.

## Example

```javascript
// Register the main block and name the related blocks.
StartupEvents.registry('block', event => {
	// Supply the block ID and TerraFirmaCraft builder type.
	event.create('kubejs:field_soil', 'tfc:dirt')
		// Supply the grass ID and a callback that keeps its defaults.
		.grass('kubejs:field_grass', block => {})
		// Supply the farmland ID and a callback that keeps its defaults.
		.farmland('kubejs:field_farmland', block => {})
		// Supply the mud ID and a callback that keeps its defaults.
		.mud('kubejs:field_mud', block => {})
		// Supply the rooted ID and a callback that keeps its defaults.
		.rooted('kubejs:field_rooted', block => {})
		// Supply the path ID and a callback that keeps its defaults.
		.path('kubejs:field_path', block => {})
})
```

## What it does

The main block and all five related IDs appeared in the block registry. With callbacks alone the generated suffixes were `_grass`, `_farmland`, `_mud`, `_rooted`, `_path`. This verifies registration only.
