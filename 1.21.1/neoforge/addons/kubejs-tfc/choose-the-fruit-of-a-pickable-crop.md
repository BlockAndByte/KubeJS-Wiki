---
title: "Choose the fruit of a pickable crop"
topic_id: addon.kubejs-tfc.choose-the-fruit-of-a-pickable-crop
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.choose-the-fruit-of-a-pickable-crop.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_choose-the-fruit-of-a-pickable-crop.js`. Restart Minecraft.

## Syntax

`crop.fruit(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:apple'` | Item or stack to use. |

`crop.matureFruit(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:golden_apple'` | Item or stack to use. |

Also install the [matching climate script](set-the-climate-for-the-orchard-crop.md) before starting the game. `fruit(item)` sets the first product. `matureFruit(item)` sets the second.

## Example

```javascript
// Give a pickable crop two different products.
StartupEvents.registry('block', event => {
	// Name the block and select the TFC pickable crop builder.
	const crop = event.create('kubejs:orchard_crop', 'tfc:pickable_crop')
	crop.fruit('minecraft:apple')
	crop.matureFruit('minecraft:golden_apple')
})
```

## What it does

The crop reported an apple for its first fruit and a golden apple for its second. This checks the registered products before harvesting.
