---
title: Set the player associated with a visual bolt
topic_id: core.server.level-flash-player
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-flash-player.example
section: Server scripts
related:
  - core.server.level-particles
  - core.server.level-force-particles
  - core.server.level-flash
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a polished andesite with your main hand. Read the result in the server log.

## Syntax

`level.spawnLightning(x, y, z, visualOnly, player)` records the supplied player as the cause of the visual bolt.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:polished_andesite'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:polished_andesite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:polished_andesite', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.level
	// Choose the space above the clicked block.
	const pos = event.block.pos.above()
	// Center the X coordinate within the block.
	const x = pos.x + 0.5
	// Use the height of the space above the block.
	const y = pos.y
	// Center the Z coordinate within the block.
	const z = pos.z + 0.5
	// X, y, z, visual only, responsible player.
	level.spawnLightning(x, y, z, true, player)
	console.info('level-flash-player ' + 'player bolt')
})
```

## What it does

Creates one visual-only bolt. The bolt’s cause is the player who clicked the block.
