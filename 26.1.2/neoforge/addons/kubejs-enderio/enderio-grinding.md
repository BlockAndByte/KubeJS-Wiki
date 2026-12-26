---
title: Set grinding ball properties
topic_id: addon.kubejs-enderio.enderio-grinding
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-grinding.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use the grinding ball event to attach SAG mill settings to an item.

## Syntax

`event.add(item, output, bonus, power, durability)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Item or stack to use. |
| `output` | `1.5` | Multiplier applied to the main milling output. |
| `bonus` | `2` | Multiplier for bonus outputs from milling. |
| `power` | `0.5` | Multiplier for energy used during milling. |
| `durability` | `4321` | Durability assigned to the grinding ball. |

`event.add(item, output, bonus, power, durability)` Set the output, bonus and power multipliers, followed by durability.

## Example

```javascript
// Change grinding ball data when the server builds its data maps.
EnderIOEvents.grindingBalls(event => {
	// Set the output, bonus and power multipliers, followed by durability.
	// Item, output multiplier, bonus multiplier, power multiplier, durability.
	event.add('minecraft:stick', 1.5, 2, 0.5, 4321)
})
```

## What it does

The stick has an output multiplier of 1.5, a bonus multiplier of 2, a power multiplier of 0.5 and durability of 4321 in the grinding ball data map.
