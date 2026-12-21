---
title: "Change maximum health"
topic_id: core.server.health
kind: guide
folders:
  - server_scripts
examples:
  - core.server.health.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/health.js`

## Syntax

`mob.maxHealth` sets the maximum. Set `mob.health` separately for the current value.

## Example

```javascript
// Change maximum health.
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
	// Change maximum health.
	mob.setHeldItem('main_hand', 'minecraft:stick')
	// Change maximum health.
	mob.setEquipment('offhand', 'minecraft:shield')
	// Change maximum health.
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

Setting `mob.maxHealth` to 45 changed the base maximum health attribute to 45. The current health was set separately to 40. The client received a server maximum of 24. Raising it to 30 on the client left the server maximum at 24.
