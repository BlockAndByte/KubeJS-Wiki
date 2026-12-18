---
layout: wiki
title: "Change levels after adding points"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a light blue wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:light_blue_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.xp = 10
	// Store the xp level result in before.
	const before = player.xpLevel
	player.xpLevel = 3
	console.info('player-xp-mix ' + [before, player.xpLevel, player.xp].join(' / '))
})
```

## What it does

Replaces the player’s experience. Ten points produced level one. Setting level three then reset the point counter to zero.
