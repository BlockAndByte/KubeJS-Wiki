---
layout: wiki
title: "Check the local-player flag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a light blue concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:light_blue_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info('player-self ' + player.isSelf())
})
```

## What it does

The local-player check returned `false` for the test player on the server.
