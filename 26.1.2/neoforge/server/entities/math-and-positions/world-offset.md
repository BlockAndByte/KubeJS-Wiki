---
title: Offset a block position
topic_id: core.server.world-offset
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-offset.example
section: Server scripts
related:
  - core.server.math-limit
  - core.server.world-center
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

## Syntax

`block.offset(direction)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `direction` | `'up'` | Direction to move from the original position. |

`block.offset(direction, distance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `direction` | `'up'` | Direction to move from the original position. |
| `distance` | `3` | Distance to move in the selected direction. |

`block.offset(dx, dy, dz)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `dx` | `4` | Displacement along the corresponding axis. |
| `dy` | `0` | Displacement along the corresponding axis. |
| `dz` | `0` | Displacement along the corresponding axis. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Use `block.offset(direction)` for one step, `block.offset(direction, distance)` for several steps or `block.offset(dx, dy, dz)` for coordinate offsets.

`block.offset('up')` Move one block up.

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Move one block up.
	const a = block.offset('up')
	// Direction, distance.
	const b = block.offset('up', 3)
	// Offset, Y offset, Z offset.
	const c = block.offset(4, 0, 0)
	console.info(
		'world-offset ' +
			(a.y - block.y + ' / ' + (b.y - block.y) + ' / ' + (c.x - block.x))
	)
})
```

## What it does

The direction-only form moves one block up. Passing a distance moves three blocks up. The coordinate form moves four blocks east.

See [direction and coordinates](../../blocks/block-state-properties/block-facing.md) to choose the sign of an offset.
