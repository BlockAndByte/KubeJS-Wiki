---
layout: wiki
title: "Temporarily switch a Survival player to Creative"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**Use a disposable test world.** This briefly changes your game mode. Start in Survival. Right-click a red concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:red_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (player.gameMode().name() !== 'SURVIVAL') return
	// Set the initial creative value.
	let creative = false
	try {
		player.setCreativeMode(true)
		creative = player.isCreative()
	} finally {
		player.setCreativeMode(false)
	}
	console.info('player-mode ' + (creative + ' / ' + player.gameMode().name()))
})
```

## What it does

Runs only in Survival. It switches the player to Creative, checks the result and restores Survival in `finally`. The test logged `true / SURVIVAL`.

The Survival guard matters. Starting in Adventure, enabling Creative and then calling `setCreativeMode(false)` left the player in Survival.
