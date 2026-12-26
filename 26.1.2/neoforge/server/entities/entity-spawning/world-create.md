---
title: Create a chicken at a block
topic_id: core.server.world-create
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-create.example
section: Server scripts
related:
  - core.server.entity-create
  - core.server.level-create-reason
  - core.server.level-spawn
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

## Syntax

`block.createEntity(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:chicken'` | Entity type to create. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`block.createEntity(type)` creates an entity relative to the clicked block. Compare its X and Z coordinates with the block position.

`block.createEntity('minecraft:chicken')` Create the entity used by this example.

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Create the entity used by this example.
	const chicken = block.createEntity('minecraft:chicken')
	console.info(
		'world-create ' +
			(chicken.type +
				' / ' +
				(chicken.x - block.x) +
				' / ' +
				(chicken.z - block.z))
	)
})
```

## What it does

Creates a chicken object at the clicked log’s X and Z coordinates. The example does not spawn it into the world.
