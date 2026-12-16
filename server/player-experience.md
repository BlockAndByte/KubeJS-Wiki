---
layout: wiki
title: "Add experience points"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a lapis block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:lapis_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the xp result in before.
	const before = player.getXp()
	player.addXP(5)
	console.info('player-experience ' + [before, player.getXp(), player.getXpLevel()].join(' / '))
})
```

## What it does

Awards five experience points. A player starting at zero had five points and was still at level zero.

From six points, `addXP(1)` reached level 1. `addXP(-1)` moved the player back to level 0 with six points.
