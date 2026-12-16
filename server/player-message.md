---
layout: wiki
title: "Send a status message"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a yellow wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:yellow_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.setStatusMessage(Text.of('Ready'))
	console.info('player-message ' + player.getUsername())
})
```

## What it does

Sends **Ready** to the player’s overlay message handler and prints the player name to the server log.
