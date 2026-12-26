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

## Syntax

`server.players.size()`

`server.mcPlayers.size()`

`server.getPlayer(uuid)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `uuid` | `'00000000-0000-0000-0000-000000000000'` | Unique identifier of the player to look up. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

Read `server.players.size()` and `server.mcPlayers.size()` for the connection counts. `server.getPlayer(uuid)` checks for one specific player.

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Get the server from the player.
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
