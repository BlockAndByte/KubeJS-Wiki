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
  - core.server.player-listener
  - core.server.player-update
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

## Syntax

`inv.getSlotLimit(index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Slot to inspect or change, starting at zero. |

`inv.isItemValid(index, stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Slot to inspect or change, starting at zero. |
| `stack` | `Item.of('minecraft:diamond_hoe')` | Item stack to use. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:barrel'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`inv.getSlotLimit(index)` gives the slot limit. Check `inv.isItemValid(index, stack)` separately.

## Example

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Read the clicked block inventory.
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
