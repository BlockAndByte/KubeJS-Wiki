---
title: "Change an attribute base value"
topic_id: core.server.base-attribute
kind: guide
folders:
  - server_scripts
examples:
  - core.server.base-attribute.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/base-attribute.js`

## Syntax

`mob.setAttributeBaseValue(id, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:generic.follow_range'` | Attribute whose value changes. |
| `value` | `60` | Base attribute value before modifiers. |

`mob.setAttributeBaseValue(id, value)` changes the base attribute independently of modifiers.

## Example

```javascript
// Change an attribute base value.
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
	// Change an attribute base value.
	mob.setHeldItem('main_hand', 'minecraft:stick')
	// Change an attribute base value.
	mob.setEquipment('offhand', 'minecraft:shield')
	// Change an attribute base value.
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

Calling `mob.setAttributeBaseValue('minecraft:generic.follow_range', 60)` on the test zombie produced a total follow range of 60. Setting the player’s knockback resistance base to 0.25 produced a total of 0.25 on both sides.
