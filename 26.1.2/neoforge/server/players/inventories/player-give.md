---
title: Give a diamond hoe
topic_id: core.server.player-give
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-give.example
section: Server scripts
related:
  - core.server.inventory-container
  - core.server.player-give-hand
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a diamond block with your main hand. Read the result in the server log.

## Syntax

`player.give(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond_hoe')` | Item stack to use. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:diamond_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Item ID or stack used to create the stack. |

`player.give(stack)` gives the player items without specifying a slot.

## Example

```javascript
// Match minecraft:diamond_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:diamond_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.inventory.empty) return
	player.give(Item.of('minecraft:diamond_hoe'))
	console.info('player-give ' + player.inventory.count('minecraft:diamond_hoe'))
})
```

## What it does

Starts only when the player inventory is empty. It adds a diamond hoe and checks the resulting count. The test player received one hoe.

With two sticks selected, `give` put three apples in a separate slot. Keep a reference to the stack you pass in and check its remaining count. When only two apples fit, three of the original five stayed in that stack. A full inventory left the supplied diamond hoe untouched.
