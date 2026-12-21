---
title: Read an entity name
topic_id: core.server.entity-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-name.example
section: Server scripts
related:
  - core.server.entity-teleport-level
  - core.server.entity-teleport
  - core.server.entity-script-type
  - core.server.entity-alias-uuid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

## Syntax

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
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	console.info(
		'entity-name ' +
			[
				mob.type,
				mob.name.string,
				mob.displayName.string,
				mob.level.dimension,
				mob.server != null
			].join(' / ')
	)
})
```

## What it does

Reads the type ID, name, display name, dimension and server availability. Both names printed **Chicken** in English. The chicken stays outside the world.
