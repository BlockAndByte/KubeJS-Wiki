---
title: "List TerraFirmaCraft leaves model variants"
topic_id: addon.kubejs-tfc.list-terrafirmacraft-leaves-model-variants
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.list-terrafirmacraft-leaves-model-variants.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_list-terrafirmacraft-leaves-model-variants.js`. Restart Minecraft.

## Syntax

`block.dynamicModel(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(part, model) => { … }` | Selects the model at render time. |

`part.model(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `block` | Block to use. |

`dynamicModel(callback)` receives the model part and generator. `part.model(block)` returns its resource ID. The example uses the vanilla stone model as a placeholder.

## Example

```javascript
// Keep the base model names generated during resource loading.
global.leavesModels = {}

// Register the sample block and configure its model callback.
StartupEvents.registry('block', event => {
	// Supply the block ID and TerraFirmaCraft builder type.
	const block = event.create('kubejs:sample_leaves', 'tfc:leaves')
	// Supply the related block ID and its configuration callback.
	block.flowerOffset(2).fallenLeaves('kubejs:fallen', leaves => {})
	// Receive the model variant and its model generator.
	block.dynamicModel((part, model) => {
		// Read the generated model ID for this variant.
		const id = String(part.model(block))
		global.leavesModels[part.str()] = id
		model.parent('minecraft:block/stone')
	})
})
```

## What it does

The callback recorded 4 distinct variant names and their model IDs. The check inspected the generated IDs without reviewing the rendered blocks.
