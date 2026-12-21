---
title: Select a hotbar slot
topic_id: core.server.player-slot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-slot.example
section: Server scripts
related:
  - core.server.player-grid
  - core.server.inventory-local-limit
  - core.server.player-equipment
  - core.server.inventory-insert
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`player.selectedSlot` accepts a zero-based hotbar index. Save the old index before changing it.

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
	// Store the selected slot result in selected.
	const selected = player.selectedSlot
	player.selectedSlot = 2
	// Store the selected slot result in changed.
	const changed = player.selectedSlot
	player.selectedSlot = selected
	console.info('player-slot ' + [selected, changed, player.selectedSlot].join(' / '))
})
```

## What it does

Saves the selected slot, selects the third hotbar slot and restores the saved index. The log reads 0, 2, 0 if the first slot was originally active.

The hotbar uses indices 0 through 8. `setSelectedSlot(-1)` selected slot 0 and `setSelectedSlot(12)` selected slot 8.
