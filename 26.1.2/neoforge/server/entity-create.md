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
  - core.server.entity-alias-same-team
  - core.server.world-create
  - core.planned.cross-dimension-transfer
  - core.server.entity-types
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Store the level result in level.
	const level = block.level
	// Create the entity used by this example.
	const a = level.createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const b = level.createEntity('minecraft:cow', 'command')
	console.info('entity-create ' + (a.type + ' / ' + b.type))
})
```

## What it does

Creates a chicken with the default form and a cow with the command spawn reason. Both type IDs were available without spawning either entity.
