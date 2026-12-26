---
title: "Equip a living entity"
topic_id: core.server.equip
kind: guide
folders:
  - server_scripts
examples:
  - core.server.equip.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/equip.js`

## Syntax

`mob.setHeldItem(hand, stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `hand` | `'main_hand'` | Hand whose current item will change. |
| `stack` | `'minecraft:stick'` | Item stack to use. |

`mob.setHeldItem(hand, stack)` changes a hand stack. Equipment slot names differ from hand names.

## Example

```javascript
// Equip a living entity.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Prepare a zombie.
	const mob = l.createEntity('minecraft:zombie')
	mob.maxHealth = 45
	mob.health = 40
	mob.headArmorItem = 'minecraft:iron_helmet'
	mob.chestArmorItem = 'minecraft:iron_chestplate'
	mob.legsArmorItem = 'minecraft:iron_leggings'
	mob.feetArmorItem = 'minecraft:iron_boots'
	mob.mainHandItem = 'minecraft:diamond_hoe'
	mob.offHandItem = 'minecraft:torch'
	// Save its original main-hand item.
	const initial = mob.getHeldItem('main_hand').id
	// Equip a living entity.
	mob.setHeldItem('main_hand', 'minecraft:stick')
	// Equip a living entity.
	mob.setEquipment('offhand', 'minecraft:shield')
	// Equip a living entity.
	mob.setAttributeBaseValue('minecraft:generic.follow_range', 60)
	mob.defaultMovementSpeed = 0.25
	mob.setMovementSpeedAddition(0.25)
	// Read the speed after addition.
	const add = mob.totalMovementSpeed
	mob.setDefaultMovementSpeedMultiplier(0.5)
	// Read speed after multiplication.
	const mult = mob.totalMovementSpeed
	mob.setTotalMovementSpeedMultiplier(1)
	console.info(
		'health ' +
			[
				mob.maxHealth,
				mob.health,
				mob.getAttributeBaseValue('minecraft:generic.max_health')
			].join('/')
	)
	console.info(
		'armor ' +
			[
				mob.headArmorItem.id,
				mob.chestArmorItem.id,
				mob.legsArmorItem.id,
				mob.feetArmorItem.id
			].join('/')
	)
	console.info(
		'equip ' +
			[
				initial,
				mob.mainHandItem.id,
				mob.offHandItem.id,
				mob.getEquipment('head').id
			].join('/')
	)
	console.info(
		'range ' +
			[mob.getAttributeTotalValue('minecraft:generic.follow_range')].join('/')
	)
	console.info(
		'speed ' +
			[mob.defaultMovementSpeed, add, mult, mob.totalMovementSpeed].join('/')
	)
})
```

## What it does

The head, chest, legs and feet armor properties returned the iron pieces assigned to them. Using `setEquipment('offhand', 'minecraft:shield')` replaced the torch in the offhand. Assigning a torch to `offHandItem` and reading it back worked on both a pig and a zombie. After the server equipped a diamond hoe, a torch and iron armor, the client and server reported the same six items. Both found the torch with `isHoldingInAnyHand()` and rejected a stick. When the client selected hotbar slot 3, the server also reported slot 3. After client-only equipment changes, the server retained its stone axe and shield and still reported an empty helmet slot.
