---
title: "Register a spreading wild crop without drops"
topic_id: addon.kubejs-tfc.register-a-spreading-wild-crop-without-drops
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.register-a-spreading-wild-crop-without-drops.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_register-a-spreading-wild-crop-without-drops.js`. Restart Minecraft.

## Syntax

`vine.fruitBlock(block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `block` | `'minecraft:melon'` | Block to use. |

`vine.models(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(part, model) => { … }` | Defines the models to generate. |

`fruitBlock(block)` selects the fruit block. `models(callback)` configures each model part. The example uses a melon block as a placeholder and disables drops.

## Example

```javascript
// Record the generated model names for a spreading wild crop.
global.vineParts = {}

// Create a vine without automatic drops.
StartupEvents.registry('block', event => {
	// Supply a new ID and the spreading wild crop builder.
	const vine = event.create('kubejs:wild_vine', 'tfc:spreading_wild_crop')
	vine.noDrops()
	vine.food('minecraft:melon_slice')
	vine.seeds('minecraft:melon_seeds')
	vine.fruitBlock('minecraft:melon')
	// Receive a model part and its model generator.
	vine.models((part, model) => {
		global.vineParts[part.str()] = String(part.model(vine)) + '/' + part.modelEx(vine)
		model.parent('minecraft:block/melon')
	})
})
```

## What it does

The vine registered with four model variants and no `part` property.

## Issues

> The default loot generator checked for a `part` property that this spreading block lacks. That stopped a test world from loading. `noDrops()` allowed loading but also disabled the default crop drops. The test also logged a missing base model for the inventory item. The generated part IDs do not verify its appearance.
