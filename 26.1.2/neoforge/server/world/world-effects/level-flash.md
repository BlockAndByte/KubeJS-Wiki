---
title: Create a visual lightning bolt
topic_id: core.server.level-flash
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-flash.example
section: Server scripts
related:
  - core.server.explosion-particles
  - core.server.level-flash-player
  - core.server.level-rocket
  - core.server.level-particles
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an andesite with your main hand. Read the result in the server log.

## Syntax

`level.spawnLightning(x, y, z, visualOnly)` places a bolt at the three coordinates. Pass `true` for a visual bolt.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:andesite'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`level.spawnLightning(x, y, z, true)` X, y, z, visual only.

## Example

```javascript
// Match minecraft:andesite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:andesite', event => {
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
	// X, y, z, visual only.
	level.spawnLightning(x, y, z, true)
	console.info('level-flash ' + 'lightning')
})
```

## What it does

Creates one lightning bolt in visual-only mode with no player assigned as its cause. The check inspected the entity before its first tick.
