---
layout: wiki
title: "Read an entity name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. The example uses an unspawned entity. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Create the entity used by this example.
	const mob = block.createEntity('minecraft:chicken')
	console.info(
		'entity-name ' +
			[
				mob.getType(),
				mob.getName().getString(),
				mob.getDisplayName().getString(),
				mob.getLevel().dimension,
				mob.getServer() != null
			].join(' / ')
	)
})
```

## What it does

Reads the type ID, name, display name, dimension and server availability. Both names printed **Chicken** in English. The chicken stays outside the world.
