---
layout: wiki
title: "Add experience levels"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a bookshelf with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:bookshelf', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the xp level result in before.
	const before = player.getXpLevel()
	player.addXPLevels(2)
	console.info('player-levels ' + [before, player.getXpLevel(), player.getXp()].join(' / '))
})
```

## What it does

Adds two levels. On the fresh test player the level rose from zero to two while `getXp()` still returned zero.

Adding levels preserved both the six stored experience points and the fractional progress toward the next level. [Setting the level](player-set-level.md) cleared both.
