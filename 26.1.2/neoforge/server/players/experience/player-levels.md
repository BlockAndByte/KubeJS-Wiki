---
title: Add experience levels
topic_id: core.server.player-levels
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-levels.example
section: Server scripts
related:
  - core.server.player-experience
  - core.server.player-xp-mix
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a bookshelf with your main hand. Read the result in the server log.

```javascript
// Match minecraft:bookshelf, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:bookshelf', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the xp level result in before.
	const before = player.xpLevel
	player.addXPLevels(2)
	console.info('player-levels ' + [before, player.xpLevel, player.xp].join(' / '))
})
```

## What it does

Adds two levels. On the fresh test player the level rose from zero to two while `getXp()` still returned zero.

Adding levels preserved both the six stored experience points and the fractional progress toward the next level. [Setting the level](player-set-level.md) cleared both.
