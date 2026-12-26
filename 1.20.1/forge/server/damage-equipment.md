---
title: "Damage equipped armor"
topic_id: core.server.damage-equipment
kind: guide
folders:
  - server_scripts
examples:
  - core.server.damage-equipment.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/damage-equipment.js`

## Syntax

`z.damageEquipment(damageEquipment)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `damageEquipment` | `'head'` | Equipment slot containing the item to damage. |

`z.damageEquipment(slot, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `'head'` | Inventory or equipment slot. |
| `amount` | `2` | Durability points to remove. |

`z.damageEquipment(slot, amount, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `'head'` | Inventory or equipment slot. |
| `amount` | `2000` | Durability points to remove. |
| `callback` | `stack => { … }` | Handles the equipment or held item breaking. |

`z.damageEquipment(slot, amount, callback)` selects the armor slot, damage and optional break callback.

## Example

```javascript
// Damage equipped armor.
ServerEvents.loaded(event => {
	// Prepare a zombie.
	const z = event.server.overworld().createEntity('minecraft:zombie')
	z.mainHandItem = 'minecraft:diamond_hoe'
	z.headArmorItem = 'minecraft:iron_helmet'
	// Check for the equipped hoe.
	const held = z.isHoldingInAnyHand('minecraft:diamond_hoe')
	z.damageHeldItem()
	// Damage equipped armor.
	z.damageHeldItem('main_hand', 3)
	z.damageEquipment('head')
	// Damage equipped armor.
	z.damageEquipment('head', 2)
	// Read tool damage.
	const hand = z.mainHandItem.damageValue
	// Read helmet damage.
	const head = z.headArmorItem.damageValue
	let broken = 0
	// Damage equipped armor.
	z.damageEquipment('head', 2000, stack => broken++)
	// Damage equipped armor.
	z.damageHeldItem('main_hand', 2000, stack => broken++)
	// Save the starting health limit.
	const before = z.maxHealth
	// Damage equipped armor.
	z.modifyAttribute('minecraft:generic.max_health', 'kubejs:bonus', 5, 'addition')
	// Read the modified limit.
	const added = z.maxHealth
	// Damage equipped armor.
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

Calling `damageEquipment('head')` and then `damageEquipment('head', 2)` took three durability from an iron helmet. A third argument can handle breakage. The break callback ran once and the head slot was empty afterward. On a Forge test player the helmet lost one point by default, then two more with an explicit amount. Breaking it called the callback once. A second call on the empty slot did not trigger it again. On the local client, calling the three forms on a temporary helmet did not change its damage or trigger a break callback. The server confirmed the slot remained empty.
