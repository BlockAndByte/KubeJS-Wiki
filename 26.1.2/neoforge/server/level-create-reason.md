---
title: Create an entity with a spawn reason
topic_id: core.server.level-create-reason
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-create-reason.example
section: Server scripts
related:
  - core.server.explosion-particles
  - core.server.level-flash
  - core.server.level-drop-at
  - core.server.level-barrel
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a bricks with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:bricks', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Create the entity used by this example.
	const mob = event.level.createEntity('minecraft:chicken', 'command')
	console.info('level-create-reason ' + (mob.type + ' / ' + mob.addedToLevel))
})
```

## What it does

Creates a chicken using the command spawn reason. The entity reports `false` for `isAddedToLevel()` until it is spawned.
