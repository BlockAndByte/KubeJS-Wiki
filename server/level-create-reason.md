---
layout: wiki
title: "Create an entity with a spawn reason"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a bricks with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:bricks', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Create the entity used by this example.
	const mob = event.getLevel().createEntity('minecraft:chicken', 'command')
	console.info('level-create-reason ' + (mob.getType() + ' / ' + mob.isAddedToLevel()))
})
```

## What it does

Creates a chicken using the command spawn reason. The entity reports `false` for `isAddedToLevel()` until it is spawned.
