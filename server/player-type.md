---
layout: wiki
title: "Check player type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Get player from this event.
	const player = event.player
	console.info(
		'player-type ' +
			[
				player.isPlayer(),
				player.isLiving(),
				player.isFake(),
				player.isServerPlayer(),
				player.isClientPlayer(),
				player.isMiningBlock()
			].join(' / ')
	)
})
```

## What it does

Checks the player, living, fake, server-side, client-side and mining flags in order. The isolated server used a fake player, so the third flag was true.

`isMiningBlock()` returned `false` while idle, `true` after mining started and `false` after the player aborted. The target block remained in place.
