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
  - core.server.entity-alias-uuid
  - core.server.entity-nbt
  - core.server.entity-alias-source-actual
  - core.server.entity-alias-source-direct
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	mob.persistentData.putInt('visits', 3)
	console.info('entity-persistent ' + mob.persistentData.getIntOr('visits', 0))
})
```

## What it does

Writes an integer to the new chicken’s persistent data and reads it back immediately. The example does not spawn or save the entity.
