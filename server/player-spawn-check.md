---
layout: wiki
title: "Check the player spawn helper"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a purple wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:purple_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the id result in before.
	const before = player.getId()
	player.spawn()
	console.info('player-spawn-check ' + (before === player.getId()))
})
```

## What it does

The existing player kept the same entity ID after `spawn()`. In this build the player implementation returns immediately. This call does not create a second player or trigger a respawn.
