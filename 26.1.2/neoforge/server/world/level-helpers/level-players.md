---
title: List players in the current level
topic_id: core.server.level-players
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-players.example
section: Server scripts
related:
  - core.server.read-level-game-rules
  - core.server.level-game-counter
  - core.server.level-time-check
  - core.server.level-runtime-side
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a stone bricks with your main hand. Read the result in the server log.

## Syntax

`level.mcPlayers.size()`

`level.players.size()`

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stone_bricks'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

Compare `level.mcPlayers.size()` and `level.players.size()` in the clicked block’s dimension.

## Example

```javascript
// Match minecraft:stone_bricks, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:stone_bricks', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.level
	console.info(
		'level-players ' + (level.mcPlayers.size() + ' / ' + level.players.size())
	)
})
```

## What it does

Reads both player lists for the current level. With one test player present, both lists had size 1.
