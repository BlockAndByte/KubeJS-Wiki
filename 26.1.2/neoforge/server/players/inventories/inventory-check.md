---
title: Inspect barrel slots
topic_id: core.server.inventory-check
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-check.example
section: Server scripts
related:
  - core.server.player-give-hand
  - core.server.inventory-local-insert-any
  - core.server.player-listener
  - core.server.player-update
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Store the inventory result in inv.
	const inv = block.inventory
	console.info(
		'inventory-check ' +
			(inv.slots +
				' / ' +
				inv.width +
				' / ' +
				inv.height +
				' / ' +
				inv.getSlotLimit(0) +
				' / ' +
				inv.mutable +
				' / ' +
				// Index, stack.
				inv.isItemValid(0, Item.of('minecraft:diamond_hoe')))
	)
})
```

## What it does

Right-click a barrel to inspect its item handler. It reported 27 slots arranged in nine columns and three rows. Slot zero reported a limit of 99 and accepted a diamond hoe as a valid item. The slot limit alone does not establish how many hoes can stack.
