---
layout: wiki
title: "Read a barrel inventory"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	console.info(
		'world-slots ' +
			(block.inventory.slots + ' / ' + block.getInventory('up').slots)
	)
})
```

## What it does

The barrel exposed 27 slots through both the default inventory and the top side.
