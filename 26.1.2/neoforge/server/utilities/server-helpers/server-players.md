---
title: List connected players
topic_id: core.server.server-players
kind: guide
folders:
  - server_scripts
examples:
  - core.server.server-players.example
section: Server scripts
related:
  - core.server.server-dedicated
  - core.server.server-entities
  - core.server.server-entity
  - core.server.server-level
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Store the server result in server.
	const server = player.server
	console.info(
		'server-players ' +
			[
				server.players.size(),
				server.mcPlayers.size(),
				server.getPlayer('00000000-0000-0000-0000-000000000000') == null
			].join(' / ')
	)
})
```

## What it does

Both connected-player lists were empty in the isolated test. The synthetic player was outside the connection list. Looking up the all-zero UUID returned no player.
