---
title: Read player inventory sizes
topic_id: core.server.player-inventory
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-inventory.example
section: Server scripts
related:
  - core.server.player-cursor
  - core.server.inventory-local-contents
  - core.server.inventory-local-dimensions
  - core.server.inventory-local-simulate-extract
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`player.inventory.slots` counts slots. Read `player.selectedSlot` for the active hotbar index.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	console.info(
		'player-inventory ' +
			[
				player.inventory.slots,
				player.craftingGrid.slots,
				player.selectedSlot,
				player.mouseItem.empty
			].join(' / ')
	)
})
```

## What it does

The player inventory handler reported 43 slots, the crafting grid reported four and the selected hotbar index was zero. The cursor stack was empty.
