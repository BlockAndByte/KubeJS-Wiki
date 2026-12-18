---
layout: wiki
title: "Read a player\u2019s food level"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	console.info('player-food ' + [player.foodLevel, player.saturation].join(' / '))
})
```

## What it does

Prints food level and saturation. The fresh test player reported 20 and 5.
