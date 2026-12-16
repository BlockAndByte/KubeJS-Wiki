---
layout: wiki
title: "Set an experience level"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a cyan wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:cyan_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.setXpLevel(4)
	console.info('player-set-level ' + [player.getXpLevel(), player.getXp()].join(' / '))
})
```

## What it does

Sets the player to level four. The point counter returned zero after the change.

Setting level 3 cleared the accumulated points and partial progress. Setting a negative level returned the player to level 0.
