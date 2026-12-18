---
title: Inspect possible log drops
topic_id: core.server.world-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-drops.example
section: Server scripts
related:
  - core.server.world-neighbors
  - core.server.world-dimension
  - core.server.world-light
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-drops ' +
			(block.drops.get(0).id +
				' / ' +
				block.getDrops(event.player, Item.of('minecraft:iron_axe')).get(0).id +
				' / ' +
				Item.of('minecraft:iron_axe').getHarvestSpeed(block))
	)
})
```

## What it does

Both drop previews returned an oak log. The iron axe reported a harvest speed of 6 against this block. The script leaves the log in place.
