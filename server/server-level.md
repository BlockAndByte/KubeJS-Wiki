---
layout: wiki
title: "Look up the Overworld"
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
		'server-level ' +
			[
				server.getOverworld().dimension,
				server.getLevel('minecraft:overworld').dimension,
				server.getName()
			].join(' / ')
	)
})
```

## What it does

The dedicated Overworld accessor and the dimension ID lookup resolved to the same level. The last value is the server name component.
