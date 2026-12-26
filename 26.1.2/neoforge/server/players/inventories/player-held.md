---
title: Check both hands for an item
topic_id: core.server.player-held
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-held.example
section: Server scripts
related:
  - core.server.player-snapshot
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Start with an empty inventory. Read the result in the server log.

## Syntax

`player.isHoldingInAnyHand(ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:diamond_hoe'` | Ingredient to match. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

`player.isHoldingInAnyHand(ingredient)` checks both hands for a match.

`player.setItemInHand('main_hand', Item.of('minecraft:diamond_hoe'))` Hand, item.

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	if (!player.inventory.empty) return
	// Hand, item.
	player.setItemInHand('main_hand', Item.of('minecraft:diamond_hoe'))
	// Set the initial result value.
	const result = [
		player.isHoldingInAnyHand('minecraft:diamond_hoe'),
		player.isHoldingInAnyHand('minecraft:stick')
	].join(' / ')
	// Hand, item.
	player.setItemInHand('main_hand', Item.empty)
	// Hand, item.
	player.setItemInHand('off_hand', Item.empty)
	console.info('player-held ' + result)
})
```

## What it does

With an empty inventory, puts a diamond hoe in the main hand, checks both hands for a hoe and a stick, then removes the temporary hoe. The checks returned true and false.
