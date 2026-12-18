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

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	// Store the nbt result in data.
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
