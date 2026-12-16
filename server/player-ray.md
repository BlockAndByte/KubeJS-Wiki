---
layout: wiki
title: "Trace a player\u2019s view"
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
		'player-ray ' +
			[player.rayTrace().type, player.rayTrace(5).type, player.rayTrace(5, false).type].join(
				' / '
			)
	)
})
```

## What it does

Checks the default view trace, one limited to five blocks and one with its boolean argument disabled. The synthetic click did not aim the test player at the block, so all three traces returned `MISS`.

With source water in front of stone, `rayTrace(5)` and `rayTrace(5, true)` hit the water. `rayTrace(5, false)` reached the stone. A ray too short to reach its target returned `MISS`.
