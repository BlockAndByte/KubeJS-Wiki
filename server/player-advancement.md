---
layout: wiki
title: "Check an advancement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a black concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:black_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info('player-advancement ' + player.isAdvancementDone('minecraft:story/mine_stone'))
})
```

## What it does

Checks the Stone Age advancement. A fresh player returned `false`.
