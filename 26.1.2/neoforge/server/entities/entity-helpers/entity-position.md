---
title: Set entity coordinates
topic_id: core.server.entity-position
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-position.example
section: Server scripts
related:
  - core.server.entity-gear
  - core.server.entity-alias-body-yaw
  - core.server.entity-alias-pitch
  - core.server.entity-rotate
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`block.createEntity(entityType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:chicken'` | Entity type to create. |

`block.createEntity('minecraft:chicken')` Create the entity used by this example.

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	mob.x = block.x + 1
	mob.y = block.y + 2
	mob.z = block.z + 3
	console.info(
		'entity-position ' +
			[mob.x - block.x, mob.y - block.y, mob.z - block.z].join(' / ')
	)
})
```

## What it does

Sets X, Y and Z separately on a new chicken object. Relative to the log, the chicken is one block east, two blocks up and three blocks south.
