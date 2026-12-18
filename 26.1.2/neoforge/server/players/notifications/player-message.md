---
title: Send a status message
topic_id: core.server.player-message
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-message.example
section: Server scripts
related:
  - core.server.player-tell
  - core.server.player-toast
  - core.server.player-toast-data
  - core.server.text-notice-message
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a yellow wool with your main hand. Read the result in the server log.

```javascript
// Match minecraft:yellow_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:yellow_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.statusMessage = Text.of('Ready')
	console.info('player-message ' + player.username)
})
```

## What it does

Sends **Ready** to the player’s overlay message handler and prints the player name to the server log.
