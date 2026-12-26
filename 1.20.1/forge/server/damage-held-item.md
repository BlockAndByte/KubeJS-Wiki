---
title: "Damage a held item"
topic_id: core.server.damage-held-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.damage-held-item.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/damage-held-item.js`

## Syntax

`z.damageHeldItem()`

`z.damageHeldItem(hand, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hand` | `'main_hand'` | Hand holding the item that loses durability. |
| `amount` | `3` | Durability points to remove. |

`z.damageHeldItem(hand, amount, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hand` | `'main_hand'` | Hand holding the item that loses durability. |
| `amount` | `2000` | Durability points to remove. |
| `callback` | `stack => { … }` | Handles the equipment or held item breaking. |

`z.damageHeldItem(hand, amount, callback)` targets a hand. The no-argument example damages the main-hand stack by one.

## Example

```javascript
// Damage a held item.
ServerEvents.loaded(event => {
	// Prepare a zombie.
	const z = event.server.overworld().createEntity('minecraft:zombie')
	z.mainHandItem = 'minecraft:diamond_hoe'
	z.headArmorItem = 'minecraft:iron_helmet'
	// Check for the equipped hoe.
	const held = z.isHoldingInAnyHand('minecraft:diamond_hoe')
	z.damageHeldItem()
	// Damage a held item.
	z.damageHeldItem('main_hand', 3)
	z.damageEquipment('head')
	// Damage a held item.
	z.damageEquipment('head', 2)
	// Read tool damage.
	const hand = z.mainHandItem.damageValue
	// Read helmet damage.
	const head = z.headArmorItem.damageValue
	let broken = 0
	// Damage a held item.
	z.damageEquipment('head', 2000, stack => broken++)
	// Damage a held item.
	z.damageHeldItem('main_hand', 2000, stack => broken++)
	// Save the starting health limit.
	const before = z.maxHealth
	// Damage a held item.
	z.modifyAttribute('minecraft:generic.max_health', 'kubejs:bonus', 5, 'addition')
	// Read the modified limit.
	const added = z.maxHealth
	// Damage a held item.
	z.removeAttribute('minecraft:generic.max_health', 'kubejs:bonus')
	console.info('wear ' + [held, hand, head].join('/'))
	console.info(
		'broken ' +
			[broken, z.headArmorItem.empty, z.mainHandItem.empty].join('/')
	)
	console.info('bonus ' + [before, added, z.maxHealth].join('/'))
})
```

## What it does

On a zombie, `damageHeldItem()` took one durability from a diamond hoe. Calling `damageHeldItem('main_hand', 3)` took three more. Supplying a break callback as the third argument ran it when the tool broke and left the hand empty. On a Forge test player the no-argument call damaged the main hand by one. The offhand form took three points from a shovel. Breaking that shovel called the supplied callback once and left the main hand unchanged. Apply durability changes on the server. On a local client player with temporary equipment, all three forms left damage unchanged and no break callback fired. The server inventory stayed empty.
