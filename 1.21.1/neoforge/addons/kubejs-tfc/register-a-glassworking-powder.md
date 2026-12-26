---
title: "Register a glassworking powder"
topic_id: addon.kubejs-tfc.register-a-glassworking-powder
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.register-a-glassworking-powder.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_register-a-glassworking-powder.js`. Restart Minecraft.

## Syntax

`finish.items(first, second)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `first` | `'minecraft:flint'` | Item accepted as powder for this glassworking operation. |
| `second` | `'minecraft:quartz'` | Item accepted as powder for this glassworking operation. |

`finish.powder(texture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `texture` | `'minecraft:item/flint'` | Resource location of the texture. |

`finish.workingTemperature(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `800` | Temperature required for processing. |

`items(...items)` lists the accepted items. `powder(texture)` supplies the powder texture. `workingTemperature(value)` sets the required heat.

## Example

```javascript
// Register a powder operation for glassworking.
StartupEvents.registry('tfc:glass_operation', event => {
	// Create the operation and specify its powder texture.
	const finish = event.create('kubejs:flint_finish')
	finish.powder('minecraft:item/flint')
	// Accept flint or quartz as the powder input.
	finish.items('minecraft:flint', 'minecraft:quartz')
	finish.workingTemperature(800)
	finish.applicationSound('minecraft:block.glass.hit')
})
```

## What it does

The powder lookup returned this operation for flint. The entry contained two items and used the glass hit sound. A cold stick failed the temperature check.
