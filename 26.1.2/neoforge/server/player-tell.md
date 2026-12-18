---
title: Send a chat message
topic_id: core.server.player-tell
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-tell.example
section: Server scripts
related:
  - core.server.player-stage
  - core.server.player-menu-ray
  - core.server.player-message
  - core.server.player-spawn
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a green wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:green_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.tell(Text.of('Garden ready'))
	console.info('player-tell ' + player.username)
})
```

## What it does

Sends **Garden ready** to the player’s system message handler and prints the player name.
