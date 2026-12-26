---
title: Spawn a chicken at a chosen position
topic_id: core.server.level-spawn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-spawn.example
section: Server scripts
related:
  - core.server.level-create-reason
  - core.server.entity-create
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Each click creates a chicken. Right-click a granite with your main hand. Read the result in the server log.

## Syntax

`level.spawnEntity(type, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:chicken'` | Entity type to create in the level. |
| `callback` | `mob => { … }` | Configures the entity as part of spawning it. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:granite'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`level.spawnEntity(type, callback)` spawns the selected entity. Set its position and tag in the callback. Each qualifying click adds another chicken.

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Match minecraft:granite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:granite', event => {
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
	// Choose a chicken and configure it in the callback.
	level.spawnEntity('minecraft:chicken', mob => {
		// X, y, z.
		mob.setPos(x, y, z)
		mob.addTag('garden_chicken')
	})
	console.info('level-spawn ' + 'chicken')
})
```

## What it does

Adds a chicken tagged `garden_chicken` at the center of the space above the block. The server found one new chicken at that position.
