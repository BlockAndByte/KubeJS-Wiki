---
title: "Apply a temporary health modifier"
topic_id: core.server.modify-health
kind: guide
folders:
  - server_scripts
examples:
  - core.server.modify-health.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/modify-health.js`

```javascript
// Apply a temporary health modifier.
ServerEvents.loaded(event => {
	const z = event.server.overworld().createEntity('minecraft:zombie')
	z.mainHandItem = 'minecraft:diamond_hoe'
	z.headArmorItem = 'minecraft:iron_helmet'
	const held = z.isHoldingInAnyHand('minecraft:diamond_hoe')
	z.damageHeldItem()
	// Apply a temporary health modifier.
	z.damageHeldItem('main_hand', 3)
	z.damageEquipment('head')
	// Apply a temporary health modifier.
	z.damageEquipment('head', 2)
	const hand = z.mainHandItem.damageValue
	const head = z.headArmorItem.damageValue
	let broken = 0
	// Apply a temporary health modifier.
	z.damageEquipment('head', 2000, stack => broken++)
	// Apply a temporary health modifier.
	z.damageHeldItem('main_hand', 2000, stack => broken++)
	const before = z.maxHealth
	// Apply a temporary health modifier.
	z.modifyAttribute('minecraft:generic.max_health', 'kubejs:bonus', 5, 'addition')
	const added = z.maxHealth
	// Apply a temporary health modifier.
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

Calling `modifyAttribute('minecraft:generic.max_health', 'kubejs:bonus', 5, 'addition')` raised a zombie's maximum health from 20 to 25. Calling `removeAttribute('minecraft:generic.max_health', 'kubejs:bonus')` restored 20. A three-point bonus raised a player’s maximum from 24 to 27 on the server. Removing it restored 24.
