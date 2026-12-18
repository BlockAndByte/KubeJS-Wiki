---
layout: wiki
title: "Set experience points"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a blue wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:blue_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.xp = 10
	console.info('player-set-points ' + [player.xp, player.xpLevel].join(' / '))
})
```

## What it does

Sets experience to ten points. The test player reached level one. This replaces the existing amount.
