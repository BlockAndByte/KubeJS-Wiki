---
title: "Name a crop’s seed and spent block"
topic_id: addon.kubejs-tfc.name-a-crop-s-seed-and-spent-block
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.name-a-crop-s-seed-and-spent-block.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_name-a-crop-s-seed-and-spent-block.js`. Restart Minecraft.

## Syntax

`crop.seedItem(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:garden_seeds'` | Item identifier used by the builder. |
| `callback` | `seeds => { … }` | Configures the seed item registered for this crop. |

`crop.deadBlock(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:spent_crop'` | Identifies the entry. |
| `callback` | `dead => { … }` | Configures the block left after the crop dies. |

`crop.existingProductItem(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:wheat'` | Item or stack to use. |

Also install the [matching climate script](set-the-climate-for-the-garden-crop.md) before starting the game. `seedItem(id, callback)` registers the seed item. `deadBlock(id, callback)` names the spent crop. `existingProductItem(item)` selects an existing product.

## Example

```javascript
// Define a crop using an existing product and named seed item.
StartupEvents.registry('block', event => {
	// Supply a new crop ID and the TerraFirmaCraft crop builder.
	const crop = event.create('kubejs:garden_crop', 'tfc:crop')
	crop.stages(6)
	crop.existingProductItem('minecraft:wheat')
	// Supply the seed item ID and its callback.
	crop.seedItem('kubejs:garden_seeds', seeds => {})
	// Supply the spent block ID and its callback.
	crop.deadBlock('kubejs:spent_crop', dead => {})
})
```

## What it does

The crop, named seeds and spent block registered. With callback-only forms a second crop received IDs ending in `_seeds` and `_dead`. The model callback for six stages received ages 0 through 6. This check did not harvest the crop.
