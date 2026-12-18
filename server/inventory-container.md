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
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Store the inventory result in inv.
	const inv = block.inventory
	console.info(
		'inventory-container ' +
			[
				inv.asContainer() == null,
				block.entity.containerSize,
				inv.getBlock(block.level) == null
			].join(' / ')
	)
})
```

## What it does

The barrel handler returned `null` for both `asContainer()` and `getBlock(level)`. The block entity itself reported 27 slots.
