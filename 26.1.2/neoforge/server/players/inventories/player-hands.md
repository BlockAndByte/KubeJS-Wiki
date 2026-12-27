---
title: Equip an item in each hand
topic_id: core.server.player-hands
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-hands.example
section: Server scripts
related:
  - core.server.inventory-container
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Start with an empty inventory. Read the result in the server log.

## Syntax

`player.setItemInHand(hand, stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hand` | `'main_hand'` | Hand in which to place the stack. |
| `stack` | `Item.empty` | Stack to put in the chosen hand. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.setItemInHand(hand, stack)` replaces the stack in the named hand. Use `Item.empty` to clear it.

`player.setItemInHand('main_hand', Item.empty)` Hand, item.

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
	player.mainHandItem = 'minecraft:diamond_hoe'
	player.offHandItem = 'minecraft:stick'
	// Store the held item result in first.
	const first = player.getHeldItem('main_hand').id
	// Hand, item.
	player.setHeldItem('main_hand', 'minecraft:iron_hoe')
	// Set the initial result value.
	const result = [first, player.mainHandItem.id, player.offHandItem.id].join(' / ')
	// Hand, item.
	player.setItemInHand('main_hand', Item.empty)
	// Hand, item.
	player.setItemInHand('off_hand', Item.empty)
	console.info('player-hands ' + result)
})
```

## What it does

Starts with an empty inventory. The main hand held a diamond hoe and then an iron hoe. The offhand kept the stick. The script empties both hands at the end.

## Related tasks

- [Inspect the stack in chat](../../../get-started/inspect-held-item.md)
