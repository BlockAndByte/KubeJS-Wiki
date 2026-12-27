---
title: Apply helmet wear
topic_id: core.server.player-wear-equip
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-wear-equip.example
section: Server scripts
related:
  - core.server.player-cooldown
  - core.server.player-wear-held
  - core.server.player-flight
  - core.server.player-glide
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a yellow concrete with your main hand. Read the result in the server log.

## Syntax

`player.damageEquipment(slot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `'head'` | Equipment slot containing the item to damage. |

`player.damageEquipment(slot, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `'head'` | Inventory or equipment slot. |
| `amount` | `2` | Durability points to remove. |

`player.damageEquipment(slot, amount, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `'head'` | Inventory or equipment slot. |
| `amount` | `1` | Durability points to remove. |
| `callback` | `stack => { … }` | Handles the equipment or held item breaking. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:yellow_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

In Survival, leave the helmet slot empty. `player.damageEquipment(slot, amount)` applies wear to the named equipment slot.

## Example

```javascript
// Match minecraft:yellow_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:yellow_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.headArmorItem.empty) return
	player.headArmorItem = Item.of('minecraft:iron_helmet')
	player.damageEquipment('head')
	// Store the damage value result in one.
	const one = player.headArmorItem.damageValue
	// Slot, damage.
	player.damageEquipment('head', 2)
	// Store the damage value result in three.
	const three = player.headArmorItem.damageValue
	// Slot, damage, break callback.
	player.damageEquipment('head', 1, stack => console.info('Item broke'))
	// Store the damage value result in four.
	const four = player.headArmorItem.damageValue
	player.headArmorItem = Item.empty
	console.info('player-wear-equip ' + [one, three, four].join(' / '))
})
```

## What it does

In Survival with an empty helmet slot, the script temporarily equips an iron helmet. The three calls raised its damage to 1, 3 and 4 before removing it. The item survives these calls. A separate test exceeded its remaining durability. The callback ran once and received an empty stack (`0 minecraft:air`). The slot was empty afterward.

For an offhand item, use the equipment slot `offhand`. Calling `damageEquipment('offhand', 3)` raised the sword’s damage from 2 to 5.
