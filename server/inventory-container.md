---
layout: wiki
title: "Find the container behind a barrel"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Store the inventory result in inv.
	const inv = block.getInventory()
	console.info(
		'inventory-container ' +
			[
				inv.asContainer() == null,
				block.getEntity().getContainerSize(),
				inv.getBlock(block.getLevel()) == null
			].join(' / ')
	)
})
```

## What it does

The barrel handler returned `null` for both `asContainer()` and `getBlock(level)`. The block entity itself reported 27 slots.
