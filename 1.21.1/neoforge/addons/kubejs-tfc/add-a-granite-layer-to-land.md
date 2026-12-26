---
title: "Add a granite layer to land"
topic_id: addon.kubejs-tfc.add-a-granite-layer-to-land
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.add-a-granite-layer-to-land.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_add-a-granite-layer-to-land.js`. Restart Minecraft.

## Syntax

`event.defineLayer(id, rockMap)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'garden_rock'` | Identifies the entry. |
| `rockMap` | `{ granite: 'bottom' }` | Maps the rock types used in this layer. |

`defineLayer(id, rockMap)` pairs a layer name with its rock choices. Each value names the layer below that rock.

## Example

```javascript
// Add a granite layer to the land choices in the default settings.
TFCEvents.defaultWorldSettings(event => {
	// Name the layer and map granite to the bottom layer below it.
	event.defineLayer('garden_rock', { granite: 'bottom' })
	// Include it among the choices for land.
	event.addLandLayer('garden_rock')
	console.info('Granite layer: ' + event.landLayers.contains('garden_rock'))
})
```

## What it does

The land list included `garden_rock` when the default generator settings loaded. This check reads the settings before terrain generation.
