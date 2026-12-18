---
layout: wiki
title: "Check the jump statistic"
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
	// Store the stats result in stats.
	const stats = player.stats
	// Load the Stats Java class.
	const jump = Utils.getStat(Java.loadClass('net.minecraft.stats.Stats').JUMP)
	console.info('stat-jump ' + [stats.get(jump), stats.jumps].join(' / '))
})
```

## What it does

The registered jump statistic and the jump helper both returned zero for the test player.
