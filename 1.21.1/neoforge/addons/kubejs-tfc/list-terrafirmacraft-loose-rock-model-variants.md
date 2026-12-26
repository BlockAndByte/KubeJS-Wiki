---
title: "List TerraFirmaCraft loose rock model variants"
topic_id: addon.kubejs-tfc.list-terrafirmacraft-loose-rock-model-variants
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.list-terrafirmacraft-loose-rock-model-variants.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_list-terrafirmacraft-loose-rock-model-variants.js`. Restart Minecraft.

## Syntax

`block.models(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(part, model) => { … }` | Defines the models to generate. |

`part.model(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `block` | Block to use. |

`models(callback)` receives the model part and generator. `part.model(block)` returns its resource ID. The example uses the vanilla stone model as a placeholder.

## Example

```javascript
// Keep the base model names generated during resource loading.
global.looserockModels = {}

// Register the sample block and configure its model callback.
StartupEvents.registry('block', event => {
	// Supply the block ID and TerraFirmaCraft builder type.
	const block = event.create('kubejs:sample_loose_rock', 'tfc:loose_rock')
	// Configure the block before model generation.
	block.rockCategory('igneous_extrusive').collision()
	// Receive the model variant and its model generator.
	block.models((part, model) => {
		// Read the generated model ID for this variant.
		const id = String(part.model(block))
		global.looserockModels[part.str()] = id
		model.parent('minecraft:block/stone')
	})
})
```

## What it does

The callback recorded 3 distinct variant names and their model IDs. The check inspected the generated IDs without reviewing the rendered blocks.
