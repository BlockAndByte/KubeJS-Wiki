---
title: Look for nearby players
topic_id: core.server.world-players
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-players.example
section: Server scripts
related:
  - core.server.lookup-normalized-name
  - core.server.player-profile
  - core.server.player-speed-read
  - core.server.player-spawn-check
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

## Syntax

`block.getPlayersInRadius(value).size()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `4` | Search radius in blocks. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Compare `block.playersInRadius` with `block.getPlayersInRadius(4)` for a four-block search.

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-players ' +
			(block.playersInRadius.size() + ' / ' + block.getPlayersInRadius(4).size())
	)
})
```

## What it does

Prints the default and four-block player counts. Both were zero in the isolated world with a synthetic player. Counts with connected players may differ.
