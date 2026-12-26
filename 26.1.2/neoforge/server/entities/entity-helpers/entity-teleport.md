---
title: Move an unspawned entity
topic_id: core.server.entity-teleport
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-teleport.example
section: Server scripts
related:
  - core.server.entity-alias-distance-squared
  - core.server.entity-teleport-level
  - core.server.entity-name
  - core.server.entity-script-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

## Syntax

`mob.teleportTo(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `block.x + 1` | X coordinate. |
| `y` | `block.y + 2` | Y coordinate. |
| `z` | `block.z + 3` | Z coordinate. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`block.createEntity(entityType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:chicken'` | Entity type to create. |

`mob.teleportTo(x, y, z)` expects destination coordinates. Add each offset to the corresponding coordinate of the clicked log.

`block.createEntity('minecraft:chicken')` Create the entity used by this example.

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	// X, y, z.
	mob.teleportTo(block.x + 1, block.y + 2, block.z + 3)
	console.info(
		'entity-teleport ' +
			[mob.x - block.x, mob.y - block.y, mob.z - block.z].join(' / ')
	)
})
```

## What it does

Moves a chicken object relative to the clicked log and prints each coordinate difference. The script does not spawn it.
