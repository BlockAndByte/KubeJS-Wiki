---
title: Move an entity in its level
topic_id: core.server.entity-teleport-level
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-teleport-level.example
section: Server scripts
related:
  - core.server.entity-distance
  - core.server.entity-alias-distance-squared
  - core.server.entity-teleport
  - core.server.entity-name
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`mob.teleportToLevel(level, x, y, z, yaw, pitch)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | Destination level for the entity. |
| `x` | `1` | X coordinate. |
| `y` | `60` | Y coordinate. |
| `z` | `2` | Z coordinate. |
| `yaw` | `0` | Horizontal rotation in degrees. |
| `pitch` | `0` | Vertical rotation in degrees. |

`mob.teleportToLevel(level, x, y, z, yaw, pitch)` uses the current level here. This checks coordinates within one dimension.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Choose the overworld.
	const level = event.server.overworld()
	// Create the entity used by this example.
	// X, y, z.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Level, x, y, z, yaw, pitch.
	mob.teleportToLevel(level, 1, 60, 2, 0, 0)
	console.info('entity-teleport-level ' + (mob.x + ' / ' + mob.y + ' / ' + mob.z))
})
```

## What it does

This example uses an unspawned chicken. The entity’s coordinates changed to `(1, 60, 2)` in the same level.
