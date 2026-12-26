---
title: Give an item in hand
topic_id: core.server.player-give-hand
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-give-hand.example
section: Server scripts
related:
  - core.server.player-give
  - core.server.inventory-check
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an iron block with an empty main hand to receive a diamond hoe. If you’re holding anything in that hand, the script does nothing. Check the server log for the item ID.

## Syntax

`player.giveInHand(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond_hoe')` | Item stack to use. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:iron_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

`player.giveInHand(stack)` puts the stack in the main hand. Check that the hand is empty first.

## Example

```javascript
// Match minecraft:iron_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:iron_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.mainHandItem.empty) return
	player.giveInHand(Item.of('minecraft:diamond_hoe'))
	console.info('player-give-hand ' + player.mainHandItem.id)
})
```

## What it does

Puts a diamond hoe in the main hand when it is empty. The check reads the equipped item back.

## Issues

> Keep the empty-hand check. In a separate test without it, the player held two sticks. Calling `giveInHand` with three apples left five sticks and consumed the apples. Use [`player.give`](player-give.md) when the hand might be occupied.
