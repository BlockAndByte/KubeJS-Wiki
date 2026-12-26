---
title: Read persistent entity data
topic_id: core.server.entity-persistent
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-persistent.example
section: Server scripts
related:
  - core.scripting.persistent-data
  - core.planned.server-restart-data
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
	// Key, value.
	mob.persistentData.putInt('visits', 3)
	// Key, fallback.
	console.info('entity-persistent ' + mob.persistentData.getIntOr('visits', 0))
})
```

## What it does

Writes an integer to the new chicken’s persistent data and reads it back immediately. The example does not spawn or save the entity.
