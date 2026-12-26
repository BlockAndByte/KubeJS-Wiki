---
title: Set spawner soul power
topic_id: addon.kubejs-enderio.enderio-spawner
kind: guide
addon_id: kubejs-enderio
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.enderio-spawner.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Change the soul data that Ender IO loads for this entity.

## Syntax

`event.spawner(entity, power)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `'minecraft:cow'` | Entity to use for this operation. |
| `power` | `175` | Power setting assigned to the spawner. |

`event.spawner(entity, power)` Set the power value for the cow entry.

## Example

```javascript
// Change one Ender IO soul entry when server data loads.
EnderIOEvents.soulData(event => {
	// Set spawner soul power for the selected entity.
	// Entity, power.
	event.spawner('minecraft:cow', 175)
	console.info('Updated spawner soul data')
})
```

## What it does

The spawner soul entry for cows reported a power value of 175.
