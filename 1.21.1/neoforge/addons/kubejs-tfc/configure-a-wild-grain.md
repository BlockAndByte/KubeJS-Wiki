---
title: "Configure a wild grain"
topic_id: addon.kubejs-tfc.configure-a-wild-grain
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.configure-a-wild-grain.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_configure-a-wild-grain.js`. Restart Minecraft.

## Syntax

`seeds(item)` and `food(item)` specify existing items. `juvenileParentModel(id)` sets the model parent for the young crop.

## Example

```javascript
// Select the seed and food for a wild grain.
StartupEvents.registry('block', event => {
	// Supply the block ID and TerraFirmaCraft wild crop type.
	event.create('kubejs:wild_grain', 'tfc:wild_crop')
		.seeds('minecraft:wheat_seeds')
		.food('minecraft:wheat')
		.juvenileParentModel('minecraft:block/wheat_stage0')
})
```

## What it does

The wild grain registered with these settings. The separate tall crop model callback received four variants. This checks registration and model generation only.
