---
title: Create an entity with a spawn reason
topic_id: core.server.level-create-reason
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-create-reason.example
section: Server scripts
related:
  - core.server.entity-create
  - core.server.world-create
  - core.server.level-spawn
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a bricks with your main hand. Read the result in the server log.

## Syntax

`event.level.createEntity(type, reason)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:chicken'` | Entity type to create. |
| `reason` | `'command'` | Entity type to create. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:bricks'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`level.createEntity(type, reason)` accepts `command` as a spawn reason. Check `mob.addedToLevel` to see whether the entity has entered the world.

`event.level.createEntity('minecraft:chicken', 'command')` Type, spawn reason.

## Example

```javascript
// Match minecraft:bricks, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:bricks', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Create the entity used by this example.
	// Type, spawn reason.
	const mob = event.level.createEntity('minecraft:chicken', 'command')
	console.info('level-create-reason ' + (mob.type + ' / ' + mob.addedToLevel))
})
```

## What it does

Creates a chicken using the command spawn reason. The entity reports `false` for `addedToLevel` until it is spawned.
