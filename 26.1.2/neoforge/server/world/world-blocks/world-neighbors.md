---
title: Find neighboring blocks
topic_id: core.server.world-neighbors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-neighbors.example
section: Server scripts
related:
  - core.server.world-drops
  - core.server.world-dimension
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

## Syntax

Read the six directional properties on `block` and subtract the original coordinates to get each neighbor’s offset.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-neighbors ' +
			[
				block.down,
				block.up,
				block.north,
				block.south,
				block.west,
				block.east
			]
				.map(b => [b.x - block.x, b.y - block.y, b.z - block.z].join(','))
				.join(' / ')
	)
})
```

## What it does

Right-click a log to print offsets in down, up, north, south, west and east order. North decreases Z. East increases X.
