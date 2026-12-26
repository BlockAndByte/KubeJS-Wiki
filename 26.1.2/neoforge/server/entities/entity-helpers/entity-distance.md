---
title: Measure distances from an entity
topic_id: core.server.entity-distance
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-distance.example
section: Server scripts
related:
  - core.server.entity-team
  - core.server.entity-alias-distance-to
  - core.server.entity-alias-distance-squared
  - core.server.entity-teleport-level
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

## Syntax

`mob.distanceToBlock(pos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `pos` | `pos` | Block position in the level. |

`mob.distanceTo(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `block.x` | X coordinate. |
| `y` | `block.y` | Y coordinate. |
| `z` | `block.z` | Z coordinate. |

`mob.distanceTo(distanceTo)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `distanceTo` | `KMath.v3(block.x, block.y, block.z)` | Position to measure the distance to. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`block.createEntity(entityType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:chicken'` | Entity type to create. |

`distanceToBlock(pos)` measures to the center of the block. `distanceTo(x, y, z)` measures to the supplied coordinates. The squared forms skip the square root.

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
	mob.setPosition(block.x + 3, block.y, block.z + 4)
	// Read the block position.
	const pos = block.pos
	console.info(
		'entity-distance ' +
			[
				mob.distanceToBlock(pos),
				mob.distanceToBlockSqr(pos),
				// X, y, z.
				mob.distanceTo(block.x, block.y, block.z),
				// X, y, z.
				mob.distanceTo(KMath.v3(block.x, block.y, block.z)),
				mob.getDistanceSq(pos),
				// X, y, z.
				mob.getDistance(block.x, block.y, block.z),
				// X, y, z.
				mob.getDistanceSq(block.x, block.y, block.z)
			].join(' / ')
	)
})
```

## What it does

The entity is offset three blocks on X and four on Z. Measuring to the integer coordinates gives 5 and a squared distance of 25. The block-position forms measured to the block center and gave a squared distance of 18.75.
