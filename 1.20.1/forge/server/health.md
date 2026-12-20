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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/health.js`

```javascript
// Change maximum health.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const mob = l.createEntity('minecraft:zombie')
	mob.maxHealth = 45
	mob.health = 40
	mob.headArmorItem = 'minecraft:iron_helmet'
	mob.chestArmorItem = 'minecraft:iron_chestplate'
	mob.legsArmorItem = 'minecraft:iron_leggings'
	mob.feetArmorItem = 'minecraft:iron_boots'
	mob.mainHandItem = 'minecraft:diamond_hoe'
	mob.offHandItem = 'minecraft:torch'
	const initial = mob.getHeldItem('main_hand').id
	// Change maximum health.
	mob.setHeldItem('main_hand', 'minecraft:stick')
	// Change maximum health.
	mob.setEquipment('offhand', 'minecraft:shield')
	// Change maximum health.
	mob.setAttributeBaseValue('minecraft:generic.follow_range', 60)
	mob.defaultMovementSpeed = 0.25
	mob.setMovementSpeedAddition(0.25)
	const add = mob.totalMovementSpeed
	mob.setDefaultMovementSpeedMultiplier(0.5)
	const mult = mob.totalMovementSpeed
	mob.setTotalMovementSpeedMultiplier(1)
	console.info(
		'CORE1201 health ' +
			[
				mob.maxHealth,
				mob.health,
				mob.getAttributeBaseValue('minecraft:generic.max_health')
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 armor ' +
			[
				mob.headArmorItem.id,
				mob.chestArmorItem.id,
				mob.legsArmorItem.id,
				mob.feetArmorItem.id
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 equip ' +
			[
				initial,
				mob.mainHandItem.id,
				mob.offHandItem.id,
				mob.getEquipment('head').id
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 range ' +
			[mob.getAttributeTotalValue('minecraft:generic.follow_range')].join('/') +
			' END'
	)
	console.info(
		'CORE1201 speed ' +
			[mob.defaultMovementSpeed, add, mult, mob.totalMovementSpeed].join('/') +
			' END'
	)
})
```

## What it does

Setting `mob.maxHealth` to 45 changed the base maximum health attribute to 45. The current health was set separately to 40. The client received a server maximum of 24. Raising it to 30 on the client left the server maximum at 24.
