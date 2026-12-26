---
title: "Add a dimension to an aura type"
topic_id: addon.kubejs-natures-aura.add-a-dimension-to-an-aura-type
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-natures-aura.add-a-dimension-to-an-aura-type.example1
---

Requires [KubeJS Nature’s Aura 1.0.3](overview.md).

Save this in `kubejs/startup_scripts/kubejs-natures-aura_add-a-dimension-to-an-aura-type.js`. Restart Minecraft.

## Syntax

`event.modify(dimension, auraId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `dimension` | `'minecraft:overworld'` | Dimension whose aura settings change. |
| `auraId` | `'kubejs:warm_air'` | Aura type to apply to the dimension. |

`modify(dimension, auraId)` adds a dimension to an existing aura type. Register the type before calling it.

## Example

```javascript
// Add a second dimension to an aura type.
NaturesAuraEvents.init(event => {
	// Supply the aura ID, original dimension and color.
	event.custom('kubejs:warm_air', 'minecraft:the_nether', 0xffcc80)
	// Supply the extra dimension first and the aura ID second.
	event.modify('minecraft:overworld', 'kubejs:warm_air')
	// Supply a control aura ID, the same starting dimension and another color.
	event.custom('kubejs:hot_air', 'minecraft:the_nether', 0xff7744)
})
```

## What it does

Warm air matched both the Nether and Overworld and did not match the End. The unmodified hot air type did not match the Overworld.
