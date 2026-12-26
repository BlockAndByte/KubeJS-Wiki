---
title: Read item use statistics
topic_id: core.server.stat-items
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stat-items.example
section: Server scripts
related:
  - core.server.stat-blocks
  - core.server.stat-mobs
  - core.server.stat-damage
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

Pass the same item ID to each counter on `player.stats` to compare the five actions.

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Access the player’s statistics.
	const stats = player.stats
	console.info(
		'stat-items ' +
			[
				stats.getItemsCrafted('minecraft:diamond_hoe'),
				stats.getItemsUsed('minecraft:diamond_hoe'),
				stats.getItemsBroken('minecraft:diamond_hoe'),
				stats.getItemsPickedUp('minecraft:diamond_hoe'),
				stats.getItemsDropped('minecraft:diamond_hoe')
			].join(' / ')
	)
})
```

## What it does

Reads how many diamond hoes the player crafted, used, broke, picked up and dropped. These are historical counts, independent of the current inventory.
