---
layout: wiki
title: "Read a player profile"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Get player from this event.
	const player = event.player
	console.info(
		'player-profile ' +
			[
				player.getUsername(),
				player.getProfile().name(),
				player.getName().getString(),
				player.getDisplayName().getString()
			].join(' / ')
	)
})
```

## What it does

Logs the username, optional profile name, plain name and display name for the player who clicked. The profile accessor returned an optional value.
