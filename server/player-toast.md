---
layout: wiki
title: "Send a player notification"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an orange wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:orange_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.notify(Text.of('Garden'), Text.of('Ready'))
	console.info('player-toast ' + player.getUsername())
})
```

## What it does

The server sent a notification containing **Garden** and **Ready**. The default duration in the packet was five seconds.
