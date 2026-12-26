---
title: "Select a clutch model by power state"
topic_id: addon.kubejs-tfc.select-a-clutch-model-by-power-state
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.select-a-clutch-model-by-power-state.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_select-a-clutch-model-by-power-state.js`. Restart Minecraft.

## Syntax

`clutch.models(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(part, model) => { … }` | Defines the models to generate. |

`part.powered()`

`clutch.models(callback)` supplies a part and model generator. `part.powered()` distinguishes powered variants.

## Example

```javascript
// Record which clutch variants receive a model.
global.driveModels = {}

// Register an axle with a clutch.
StartupEvents.registry('block', event => {
	// Supply the axle ID and builder type.
	const axle = event.create('kubejs:mill_axle', 'tfc:axle')
	axle.clutch(clutch => {
		// Read the model variant and configure its generated model.
		clutch.models((part, model) => {
			// Pick a parent block model for the current power state.
			const powered = part.powered()
			global.driveModels[powered ? 'on' : 'off'] = true
			model.parent(powered ? 'minecraft:block/gold_block' : 'minecraft:block/iron_block')
		})
	})
})
```

## What it does

The model callback received both power states during resource loading. The example selects gold for powered parts and iron for unpowered ones. The rendered result was not inspected.
