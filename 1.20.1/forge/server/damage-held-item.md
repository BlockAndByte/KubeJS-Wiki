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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/damage-held-item.js`

```javascript
// Damage a held item.
ServerEvents.loaded(event => {
	const z = event.server.overworld().createEntity('minecraft:zombie')
	z.mainHandItem = 'minecraft:diamond_hoe'
	z.headArmorItem = 'minecraft:iron_helmet'
	const held = z.isHoldingInAnyHand('minecraft:diamond_hoe')
	z.damageHeldItem()
	// Damage a held item.
	z.damageHeldItem('main_hand', 3)
	z.damageEquipment('head')
	// Damage a held item.
	z.damageEquipment('head', 2)
	const hand = z.mainHandItem.damageValue
	const head = z.headArmorItem.damageValue
	let broken = 0
	// Damage a held item.
	z.damageEquipment('head', 2000, stack => broken++)
	// Damage a held item.
	z.damageHeldItem('main_hand', 2000, stack => broken++)
	const before = z.maxHealth
	// Damage a held item.
	z.modifyAttribute('minecraft:generic.max_health', 'kubejs:bonus', 5, 'addition')
	const added = z.maxHealth
	// Damage a held item.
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

On a zombie, `damageHeldItem()` took one durability from a diamond hoe. Calling `damageHeldItem('main_hand', 3)` took three more. Supplying a break callback as the third argument ran it when the tool broke and left the hand empty. On a Forge test player the no-argument call damaged the main hand by one. The offhand form took three points from a shovel. Breaking that shovel called the supplied callback once and left the main hand unchanged. Apply durability changes on the server. On a local client player with temporary equipment, all three forms left damage unchanged and no break callback fired. The server inventory stayed empty.
