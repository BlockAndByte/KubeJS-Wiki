---
title: Find entities inside a box
topic_id: core.server.level-nearby
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-nearby.example
section: Server scripts
related:
  - core.server.guide-collections-group-first
  - core.server.guide-collections-group-include
  - core.server.entity-search-refresh
  - core.server.guide-collections-group-distant
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a chiseled stone bricks with your main hand. Read the result in the server log.

The script counts existing tagged entities. If none are present, the result is zero.

## Syntax

`level.getEntitiesWithin(area)` searches a box. The filter checks the `garden_chicken` tag on each entity, regardless of its type.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:chiseled_stone_bricks'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`level.getEntitiesWithin(area)`

## Example

```javascript
// Match minecraft:chiseled_stone_bricks, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:chiseled_stone_bricks', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.level
	// Find the position above the event block.
	const pos = event.block.pos.above()
	// Use the center of the block along X.
	const x = pos.x + 0.5
	// Keep the block’s Y coordinate.
	const y = pos.y
	// Use the center of the block along Z.
	const z = pos.z + 0.5
	// Load the AABB Java class.
	const box = Java.loadClass('net.minecraft.world.phys.AABB')
	// Create the area object used below.
	// X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	const area = new box(x - 2, y - 2, z - 2, x + 2, y + 2, z + 2)
	console.info(
		'level-nearby ' +
			level.getEntitiesWithin(area).filter(e => e.entityTags().contains('garden_chicken'))
				.length
	)
})
```

## What it does

Counts entities tagged `garden_chicken` in a box centered above the block. With one tagged chicken in the area, the result was 1.
