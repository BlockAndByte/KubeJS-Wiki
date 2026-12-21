---
title: "Change movement speed"
topic_id: core.server.modify-speed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.modify-speed.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/modify-speed.js`

## Syntax

`mob.totalMovementSpeed` reads the combined value after each modifier.

## Example

```javascript
// Change movement speed.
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
	// Change movement speed.
	mob.setHeldItem('main_hand', 'minecraft:stick')
	// Change movement speed.
	mob.setEquipment('offhand', 'minecraft:shield')
	// Change movement speed.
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

Starting from 0.25, adding 0.25 produced 0.5. Setting the base multiplier to 0.5 then gave 0.375. Setting the total multiplier to 1 gave 0.5. The three helpers replace the same modifier. For a player with a base speed of 0.125, the same three calls gave 0.375, 0.1875 and 0.25 on both sides.
