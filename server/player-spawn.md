---
layout: wiki
title: "Set a respawn location"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**Use a disposable test world.** This replaces your respawn point. Leave two clear blocks above the target. Right-click a green concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:green_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the block result in target.
	const target = event.getBlock().up
	player.setSpawnLocation(target)
	console.info('player-spawn ' + player.getSpawnLocation().getPos().equals(target.getPos()))
})
```

## What it does

Sets the player’s respawn point above the clicked block. The stored position matched that target. This check did not trigger a respawn.
