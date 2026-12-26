---
title: Read entity NBT
topic_id: core.server.entity-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-nbt.example
section: Server scripts
related:
  - core.server.entity-script-type
  - core.server.entity-alias-uuid
  - core.server.entity-alias-source-actual
  - core.server.entity-alias-source-direct
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

## Syntax

`mob.mergeNbt(changes)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `changes` | `{ Silent: true }` | Fields to merge into the existing NBT. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`block.createEntity(entityType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entityType` | `'minecraft:chicken'` | Entity type to create. |

Save `mob.nbt` before calling `mob.mergeNbt(changes)`. Assign the saved data back to restore the previous state.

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
	// Read the mob’s NBT.
	const data = mob.nbt
	mob.mergeNbt({ Silent: true })
	// Store the is silent result in quiet.
	const quiet = mob.silent
	mob.nbt = data
	console.info('entity-nbt ' + [quiet, mob.silent].join(' / '))
})
```

## What it does

Saves the new chicken’s tag, merges the silent flag and restores the initial tag. The silence check changed from true to false.
