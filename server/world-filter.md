---
layout: wiki
title: "Test block predicates"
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
		'world-filter ' +
			(Block.id('minecraft:oak_log').check(block) +
				' / ' +
				Block.id('minecraft:oak_log', { axis: 'x' }).check(block) +
				' / ' +
				Block.custom(b => b.id === 'minecraft:oak_log').check(block))
	)
})
```

## What it does

The ID and custom predicates matched a vertical oak log. The predicate requiring the X axis rejected it.
