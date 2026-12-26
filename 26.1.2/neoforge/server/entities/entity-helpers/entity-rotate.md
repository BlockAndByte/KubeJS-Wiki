---
title: Set entity rotation
topic_id: core.server.entity-rotate
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-rotate.example
section: Server scripts
related:
  - core.server.entity-position
  - core.server.entity-alias-pitch
  - core.server.entity-alias-yaw
  - core.server.entity-health-limit
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`mob.setRotation(yaw, pitch)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `yaw` | `90` | Horizontal rotation in degrees. |
| `pitch` | `15` | Vertical rotation in degrees. |

`mob.setRotation(90, 15)` Yaw, pitch.

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	mob.setPosition(block)
	// Yaw, pitch.
	mob.setRotation(90, 15)
	// Read the direction the mob faces.
	const facing = mob.facing
	// X, y, z, yaw, pitch.
	mob.setPositionAndRotation(block.x, block.y, block.z, 180, 30)
	console.info('entity-rotate ' + [facing, mob.facing].join(' / '))
})
```

## What it does

Sets a chicken’s position from the log and rotates it to face west. Setting position and rotation together then changed the facing to north.

On a server player, `setPositionAndRotation(x, y, z, yaw, pitch)` preserved fractional coordinates and negative angles. Read the angles through `player.yaw` and `player.pitch`.
