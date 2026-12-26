---
title: "Set grinding ball properties"
topic_id: addon.kubejs-enderio.set-grinding-ball-properties
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.set-grinding-ball-properties.example1
---

Requires [KubeJS Ender IO 1.21.1-0.14.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-enderio_set-grinding-ball-properties.js`. Restart Minecraft.

## Syntax

`event.add(item, output, bonus, power, durability)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:flint'` | Item or stack to use. |
| `output` | `2` | Multiplier applied to the main milling output. |
| `bonus` | `1.5` | Multiplier for bonus outputs from milling. |
| `power` | `0.75` | Multiplier for energy used during milling. |
| `durability` | `5000` | Durability assigned to the grinding ball. |

`add(item, output, bonus, power, durability)` sets three multipliers and a durability value for the matching item.

## Example

```javascript
// Add flint as a grinding ball for the SAG Mill.
EnderIOEvents.grindingBalls(event => {
	// Set the item, output multiplier, bonus multiplier, power multiplier and durability.
	event.add('minecraft:flint', 2, 1.5, 0.75, 5000)
})
```

## What it does

Ender IO stored 2 for output, 1.5 for bonus, 0.75 for power use and 5,000 for durability on flint. These values describe the loaded data, before any processing in a machine.
