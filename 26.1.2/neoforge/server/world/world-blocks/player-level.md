---
title: Locate the clicked block
topic_id: core.server.player-level
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-level.example
section: Server scripts
related:
  - core.server.world-dimension
  - core.server.world-drops
  - core.server.world-light
  - core.server.world-neighbors
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`level.getBlock(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `block.x` | X coordinate. |
| `y` | `block.y` | Y coordinate. |
| `z` | `block.z` | Z coordinate. |

`level.getBlock(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `block.pos` | Position of the block to read. |

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Get the player’s current level.
	const level = player.level
	console.info(
		'player-level ' +
			[
				level.overworld,
				// X, y, z.
				level.getBlock(block.x, block.y, block.z).id,
				level.getBlock(block.pos).id
			].join(' / ')
	)
})
```

## What it does

Checks the dimension and gets the clicked block using coordinates and a block position. Both forms returned the same emerald block.
