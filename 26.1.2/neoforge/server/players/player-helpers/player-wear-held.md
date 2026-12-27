---
title: Apply held item wear
topic_id: core.server.player-wear-held
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-wear-held.example
section: Server scripts
related:
  - core.server.player-cooldown
  - core.server.player-wear-equip
  - core.server.player-flight
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a blue concrete with your main hand. Read the result in the server log.

## Syntax

`player.damageHeldItem()`

`player.damageHeldItem(hand, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hand` | `'main_hand'` | Hand holding the item that loses durability. |
| `amount` | `2` | Durability points to remove. |

`player.damageHeldItem(hand, amount, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hand` | `'main_hand'` | Hand holding the item that loses durability. |
| `amount` | `1` | Durability points to remove. |
| `callback` | `stack => { … }` | Handles the equipment or held item breaking. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:blue_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

In Survival, leave the main hand empty. `player.damageHeldItem(hand, amount)` applies wear to the specified hand.

## Example

```javascript
// Match minecraft:blue_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:blue_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.mainHandItem.empty) return
	player.mainHandItem = Item.of('minecraft:diamond_hoe')
	player.damageHeldItem()
	// Store the damage value result in one.
	const one = player.mainHandItem.damageValue
	// Hand, damage.
	player.damageHeldItem('main_hand', 2)
	// Store the damage value result in three.
	const three = player.mainHandItem.damageValue
	// Hand, damage, break callback.
	player.damageHeldItem('main_hand', 1, stack => console.info('Item broke'))
	// Store the damage value result in four.
	const four = player.mainHandItem.damageValue
	player.mainHandItem = Item.empty
	console.info('player-wear-held ' + [one, three, four].join(' / '))
})
```

## What it does

In Survival with an empty main hand, the script temporarily equips a diamond hoe. The three calls raised its damage to 1, 3 and 4 before removing it. The item survives these calls. A separate test exceeded its remaining durability. The callback ran once and received an empty stack (`0 minecraft:air`). The slot was empty afterward.

Use `damageHeldItem()` for one point of main-hand damage. To select the other hand, supply both arguments. `damageHeldItem('off_hand', 2)` dealt two points of damage to the sword. Passing only `'off_hand'` failed because there is no single-argument overload.
