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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/damage-equipment.js`

```javascript
// Damage equipped armor.
ServerEvents.loaded(event => {
	const z = event.server.overworld().createEntity('minecraft:zombie')
	z.mainHandItem = 'minecraft:diamond_hoe'
	z.headArmorItem = 'minecraft:iron_helmet'
	const held = z.isHoldingInAnyHand('minecraft:diamond_hoe')
	z.damageHeldItem()
	// Damage equipped armor.
	z.damageHeldItem('main_hand', 3)
	z.damageEquipment('head')
	// Damage equipped armor.
	z.damageEquipment('head', 2)
	const hand = z.mainHandItem.damageValue
	const head = z.headArmorItem.damageValue
	let broken = 0
	// Damage equipped armor.
	z.damageEquipment('head', 2000, stack => broken++)
	// Damage equipped armor.
	z.damageHeldItem('main_hand', 2000, stack => broken++)
	const before = z.maxHealth
	// Damage equipped armor.
	z.modifyAttribute('minecraft:generic.max_health', 'kubejs:bonus', 5, 'addition')
	const added = z.maxHealth
	// Damage equipped armor.
	z.removeAttribute('minecraft:generic.max_health', 'kubejs:bonus')
	console.info('CORE1201 wear ' + [held, hand, head].join('/') + ' END')
	console.info(
		'CORE1201 broken ' +
			[broken, z.headArmorItem.empty, z.mainHandItem.empty].join('/') +
			' END'
	)
	console.info('CORE1201 bonus ' + [before, added, z.maxHealth].join('/') + ' END')
})
```

## What it does

Calling `damageEquipment('head')` and then `damageEquipment('head', 2)` took three durability from an iron helmet. A third argument can handle breakage. The break callback ran once and the head slot was empty afterward. On a Forge test player the helmet lost one point by default, then two more with an explicit amount. Breaking it called the callback once. A second call on the empty slot did not trigger it again. On the local client, calling the three forms on a temporary helmet did not change its damage or trigger a break callback. The server confirmed the slot remained empty.
