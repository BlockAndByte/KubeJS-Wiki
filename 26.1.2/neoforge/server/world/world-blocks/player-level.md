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
| `target` | `'minecraft:emerald_block'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`level.getBlock(block.x, block.y, block.z)`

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
