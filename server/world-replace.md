---
layout: wiki
title: "Replace a gold block with an oak log"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**This replaces the gold block you right-click.** Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:gold_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Store the pos result in pos.
	const pos = block.getPos()
	// Store the level result in level.
	const level = block.getLevel()
	block.set('minecraft:stone')
	// Store the block result in first.
	const first = level.getBlock(pos).id
	block.set('minecraft:oak_log', { axis: 'x' }, 3)
	// Store the get result in second.
	const second = level.getBlock(pos).getProperties().get('axis')
	block.set('minecraft:oak_log', { axis: 'z' })
	console.info(
		'world-replace ' +
			(first + ' / ' + second + ' / ' + level.getBlock(pos).toBlockStateString())
	)
})
```

## What it does

Right-clicking **replaces the gold block**. The example first sets stone, then an X-axis log with flag 3, and finally a Z-axis log. Use a disposable block.
