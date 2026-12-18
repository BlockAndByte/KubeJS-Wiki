---
title: Create entities from the level
topic_id: core.server.entity-create
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-create.example
section: Server scripts
related:
  - core.server.world-create
  - core.server.level-create-reason
  - core.server.level-spawn
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Store the level result in level.
	const level = block.level
	// Create the entity used by this example.
	const a = level.createEntity('minecraft:chicken')
	// Create the entity used by this example.
	// Type, spawn reason.
	const b = level.createEntity('minecraft:cow', 'command')
	console.info('entity-create ' + (a.type + ' / ' + b.type))
})
```

## What it does

Creates a chicken with the default form and a cow with the command spawn reason. Both type IDs were available without spawning either entity.
