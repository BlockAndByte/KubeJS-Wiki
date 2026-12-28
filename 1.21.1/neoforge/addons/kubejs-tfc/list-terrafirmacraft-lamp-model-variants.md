---
title: "List TerraFirmaCraft lamp model variants"
topic_id: addon.kubejs-tfc.list-terrafirmacraft-lamp-model-variants
kind: guide
addon_id: kubejs-tfc
section: Advanced Hackery
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.list-terrafirmacraft-lamp-model-variants.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_list-terrafirmacraft-lamp-model-variants.js`. Restart Minecraft.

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
global.lampModels = {}

// Register the sample block and configure its model callback.
StartupEvents.registry('block', event => {
	// Supply the block ID and TerraFirmaCraft builder type.
	let block = event.create('kubejs:sample_lamp', 'tfc:lamp')
	// Select the integer overload to supply a light level from 0 to 15.
	block['lightLevel(int)'](12)
	// Receive the model variant and its model generator.
	block.models((part, model) => {
		// Read the generated model ID for this variant.
		let id = String(part.model(block))
		global.lampModels[part.str()] = id
		model.parent('minecraft:block/stone')
	})
})
```

## What it does

The callback recorded 4 distinct variant names and their model IDs. The integer overload emitted 12 while lit and zero while unlit. The unqualified call with 12 emitted 15, so select the integer overload explicitly. The check inspected the generated IDs without reviewing the rendered blocks.
