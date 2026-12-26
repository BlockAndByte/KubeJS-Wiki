---
title: "Register an aura type"
topic_id: addon.kubejs-natures-aura.register-an-aura-type
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-natures-aura.register-an-aura-type.example1
---

Requires [KubeJS Nature’s Aura 1.0.3](overview.md).

Save this in `kubejs/startup_scripts/kubejs-natures-aura_register-an-aura-type.js`. Restart Minecraft.

## Syntax

`event.custom(id, dimension, color)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:forest_air'` | Identifies the entry defined by this call. |
| `dimension` | `'minecraft:overworld'` | Dimension associated with this aura type. |
| `color` | `0x00ff88` | Colour used for rendering. |

`event.custom(id, dimension, color, priority)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:desert_air'` | Identifies the entry defined by this call. |
| `dimension` | `'minecraft:the_nether'` | Dimension associated with this aura type. |
| `color` | `0xffdd00` | Colour used for rendering. |
| `priority` | `7` | Priority relative to other entries. |

`custom(id, dimension, color)` creates an aura with default priority. A fourth argument sets the priority explicitly.

## Example

```javascript
// Define two aura types when Nature's Aura initializes.
NaturesAuraEvents.init(event => {
	// Supply the aura ID, dimension ID and color.
	event.custom('kubejs:forest_air', 'minecraft:overworld', 0x00ff88)
	// Supply the aura ID, dimension ID, color and priority.
	event.custom('kubejs:desert_air', 'minecraft:the_nether', 0xffdd00, 7)
})
```

## What it does

The registry reported priorities zero and seven. Only forest air matched the Overworld.
