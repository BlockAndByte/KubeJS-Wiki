---
layout: wiki
title: "Add exhaustion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a dried kelp block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:dried_kelp_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.addExhaustion(5)
	console.info('player-exhaustion ' + player.getFoodLevel())
})
```

## What it does

Applies five exhaustion points. The test player still had 20 food immediately after the call. On the next food tick, saturation dropped from five to four and food stayed at 20.

At exactly 4 exhaustion, a food tick left saturation at 2. Adding another 0.25 and ticking again reduced saturation to 1 while hunger stayed at 12.
