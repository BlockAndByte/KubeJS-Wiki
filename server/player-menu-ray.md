---
layout: wiki
title: "Search for a chicken in the player\u2019s line of sight"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a light gray concrete with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:light_gray_concrete', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info(
		'player-menu-ray ' +
			(player.rayTraceEntity(5, entity => String(entity.getType()) === 'minecraft:chicken') !=
				null)
	)
})
```

## What it does

Checks for a chicken along the player’s view direction within five blocks. A chicken two blocks ahead at eye height returned `true`. The check returned `false` without a target.

The closest matching animal won even when the farther animal spawned first. A cow-only filter found a cow behind a stone wall. If the target must be visible, check `player.hasLineOfSight(target)` separately.
