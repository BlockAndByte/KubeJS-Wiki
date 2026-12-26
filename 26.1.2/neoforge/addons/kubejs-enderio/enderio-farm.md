---
title: Set farm soul values
topic_id: addon.kubejs-enderio.enderio-farm
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-farm.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Change the soul data that Ender IO loads for this entity.

## Syntax

`event.farm(entity, boneMeal, seeds, power)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `'minecraft:pig'` | Entity to use for this operation. |
| `boneMeal` | `1.25` | Bone meal accepted by the farm. |
| `seeds` | `2` | Seeds accepted by the farm. |
| `power` | `3.5` | Power assigned to the farm. |

`event.farm(entity, boneMeal, seeds, power)` Set the bone meal, seed and power values on the pig soul entry.

## Example

```javascript
// Change one Ender IO soul entry when server data loads.
EnderIOEvents.soulData(event => {
	// Set farm soul values for the selected entity.
	// Entity, bone meal multiplier, seed multiplier, power multiplier.
	event.farm('minecraft:pig', 1.25, 2, 3.5)
	console.info('Updated farm soul data')
})
```

## What it does

The pig farm entry reported 1.25 for bone meal, 2 for seeds and 3.5 for power.
