---
title: "Select a model for a placed item"
topic_id: addon.kubejs-tfc.select-a-model-for-a-placed-item
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - client_scripts
examples:
  - addon.kubejs-tfc.select-a-model-for-a-placed-item.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/client_scripts/kubejs-tfc_select-a-model-for-a-placed-item.js`. Restart Minecraft.

## Syntax

`event.cutout(item, model)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:apple'` | Item or stack to use. |
| `model` | `'minecraft:item/apple'` | Model resource to use. |

`event.translucent(item, model)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:glass'` | Item or stack to use. |
| `model` | `'minecraft:block/glass'` | Model resource to use. |

`cutout(item, model)` and `translucent(item, model)` select the model ID and render type for a placed item.

## Example

```javascript
// Assign two models to items placed with TerraFirmaCraft.
TFCEvents.placedItemModels(event => {
	// Supply the item and its cutout model.
	event.cutout('minecraft:apple', 'minecraft:item/apple')
	// Supply the item and its translucent model.
	event.translucent('minecraft:glass', 'minecraft:block/glass')
})
```

## What it does

The client registry stored the apple and glass model IDs with different render types. This checks model selection only.
