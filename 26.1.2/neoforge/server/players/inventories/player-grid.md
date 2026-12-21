---
title: Read the open inventory
topic_id: core.server.player-grid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-grid.example
section: Server scripts
related:
  - core.server.inventory-local-contents
  - core.server.inventory-local-dimensions
  - core.server.inventory-local-limit
  - core.server.player-slot
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`player.craftingGrid` exposes the dimensions of the player's crafting area.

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
		'player-grid ' +
			[
				player.openInventory.containerId,
				player.craftingGrid.width,
				player.craftingGrid.height
			].join(' / ')
	)
})
```

## What it does

The open menu ID was zero. The personal crafting grid was two slots wide and two slots high.
