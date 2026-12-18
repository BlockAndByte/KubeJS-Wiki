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
  - core.server.read-custom-mob-name
  - core.server.entity-alias-same-team
  - core.server.entity-create
  - core.planned.cross-dimension-transfer
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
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
