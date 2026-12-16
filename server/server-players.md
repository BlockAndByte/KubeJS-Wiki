---
layout: wiki
title: "List connected players"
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
	// Store the server result in server.
	const server = player.getServer()
	console.info(
		'server-players ' +
			[
				server.getPlayers().size(),
				server.getMcPlayers().size(),
				server.getPlayer('00000000-0000-0000-0000-000000000000') == null
			].join(' / ')
	)
})
```

## What it does

Both connected-player lists were empty in the isolated test. The synthetic player was outside the connection list. Looking up the all-zero UUID returned no player.
