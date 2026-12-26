---
title: "Create a visual lightning bolt"
topic_id: core.server.level-flash
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-flash.example
section: Server scripts
related:
  - core.server.level-rocket
---

Choose the form that fits your script. Run the examples separately.

## Lightning without a player

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an andesite with your main hand. Read the result in the server log.

### Syntax

`level.spawnLightning(x, y, z, visualOnly)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `x` | X coordinate. |
| `y` | `y` | Y coordinate. |
| `z` | `z` | Z coordinate. |
| `visualOnly` | `true` | When true, requests a lightning flash without normal strike effects. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:andesite'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`level.spawnLightning(x, y, z, visualOnly)` places a bolt at the three coordinates. Pass `true` for a visual bolt.

`level.spawnLightning(x, y, z, true)` X, y, z, visual only.

### Example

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

### What it does

Creates one lightning bolt in visual-only mode with no player assigned as its cause. The check inspected the entity before its first tick.

## Set the player associated with a visual bolt

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a polished andesite with your main hand. Read the result in the server log.

### Syntax

`level.spawnLightning(x, y, z, visualOnly, player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `x` | X coordinate. |
| `y` | `y` | Y coordinate. |
| `z` | `z` | Z coordinate. |
| `visualOnly` | `true` | When true, requests a lightning flash without normal strike effects. |
| `player` | `player` | Player associated with the bolt, or null for no player. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:polished_andesite'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`level.spawnLightning(x, y, z, visualOnly, player)` records the supplied player as the cause of the visual bolt.

### Example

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

### What it does

Creates one visual-only bolt. The bolt’s cause is the player who clicked the block.
