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
  - core.server.level-nearby
  - core.server.level-rocket
  - core.server.read-level-game-rules
  - core.server.level-game-counter
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a stone bricks with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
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
