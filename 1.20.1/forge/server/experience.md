---
title: "Change player experience"
topic_id: core.server.experience
kind: guide
folders:
  - server_scripts
examples:
  - core.server.experience.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/experience.js`

## Syntax

`p.addXP(points)` adds individual points. `p.addXPLevels(levels)` adjusts levels instead.

## Example

```javascript
// Change player experience.
ServerEvents.loaded(event => {
	// Get the Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	p.foodLevel = 12
	p.saturation = 2
	// Pass the food points and saturation modifier.
	p.addFood(3, 0.5)
	p.addExhaustion(1)
	p.xp = 7
	// Read the level at seven points.
	const first = p.xpLevel
	p.addXP(9)
	// Read the level after nine more points.
	const second = p.xpLevel
	// Save the total before adding levels.
	const total = p.xp
	p.xpLevel = 4
	p.addXPLevels(2)
	p.selectedSlot = 2
	p.giveInHand('minecraft:diamond_hoe')
	// Change player experience.
	p.addItemCooldown('minecraft:stick', 20)
	// Check the main-hand item.
	const held = p.mainHandItem.id

	console.info(
		'who ' + [p.isPlayer(), p.isFake(), p.isLiving()].join('/')
	)
	console.info(
		'food ' +
			[p.foodLevel, p.saturation, p.foodData.exhaustionLevel].join('/')
	)
	console.info('xp ' + [first, second, total, p.xpLevel, p.xp].join('/'))
	console.info(
		'slot ' +
			[p.selectedSlot, held, p.getInventory().isEmpty()].join('/')
	)
	console.info(
		'cool ' +
			[
				p.cooldowns.isOnCooldown(Item.of('minecraft:stick').item),
				p.cooldowns.isOnCooldown(Item.of('minecraft:coal').item)
			].join('/')
	)
})
```

## What it does

Seven experience points yielded level one. Adding nine gave level two and 16 points. Assigning level four and adding two levels gave level six with zero total points on the Forge test player. Changing `xp` and `xpLevel` on the client raised the local level to three. The server still reported level zero. On the client, adding seven experience points from zero gave level one and seven total points locally.
