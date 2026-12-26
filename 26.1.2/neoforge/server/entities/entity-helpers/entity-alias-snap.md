---
title: Snap an entity to a block position
topic_id: core.server.entity-alias-snap
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-snap.example
section: Server scripts
related:
  - core.server.entity-alias-yaw
  - core.server.entity-health-limit
  - core.server.entity-swing
  - core.server.entity-offhand-swing
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`new BlockPos(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `3` | X coordinate. |
| `y` | `66` | Y coordinate. |
| `z` | `5` | Z coordinate. |

Runs when the server finishes loading.

`mob.snapToBlockPos(new BlockPos(3, 66, 5), 90, 30)` mob.snapToBlockPos: position, yaw, pitch. BlockPos: x, y, z.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// mob.snapToBlockPos: position, yaw, pitch. BlockPos: x, y, z.
	mob.snapToBlockPos(new BlockPos(3, 66, 5), 90, 30)
	console.info(
		'entity-alias-snap ' +
			[mob.x, mob.y, mob.z, mob.yaw, mob.pitch].join(', ')
	)
})
```

## What it does

This example uses an unspawned chicken. The chicken moves to the horizontal center of the block at `(3.5, 66, 5.5)` with yaw 90 and pitch 30.
