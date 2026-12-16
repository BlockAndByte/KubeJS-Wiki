---
layout: wiki
title: "Send a chat message"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a green wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:green_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.tell(Text.of('Garden ready'))
	console.info('player-tell ' + player.getUsername())
})
```

## What it does

Sends **Garden ready** to the player’s system message handler and prints the player name.
