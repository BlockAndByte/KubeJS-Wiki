---
layout: wiki
title: "Inspect possible log drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	console.info(
		'world-drops ' +
			(block.getDrops().get(0).id +
				' / ' +
				block.getDrops(event.player, Item.of('minecraft:iron_axe')).get(0).id +
				' / ' +
				Item.of('minecraft:iron_axe').getHarvestSpeed(block))
	)
})
```

## What it does

Both drop previews returned an oak log. The iron axe reported a harvest speed of 6 against this block. The script leaves the log in place.
