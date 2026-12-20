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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/experience.js`

```javascript
// Change player experience.
ServerEvents.loaded(event => {
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	p.foodLevel = 12
	p.saturation = 2
	// Pass the food points and saturation modifier.
	p.addFood(3, 0.5)
	p.addExhaustion(1)
	p.xp = 7
	const first = p.xpLevel
	p.addXP(9)
	const second = p.xpLevel
	const total = p.xp
	p.xpLevel = 4
	p.addXPLevels(2)
	p.selectedSlot = 2
	p.giveInHand('minecraft:diamond_hoe')
	// Change player experience.
	p.addItemCooldown('minecraft:stick', 20)
	const held = p.mainHandItem.id

	console.info(
		'CORE1201 who ' + [p.isPlayer(), p.isFake(), p.isLiving()].join('/') + ' END'
	)
	console.info(
		'CORE1201 food ' +
			[p.foodLevel, p.saturation, p.foodData.exhaustionLevel].join('/') +
			' END'
	)
	console.info('CORE1201 xp ' + [first, second, total, p.xpLevel, p.xp].join('/') + ' END')
	console.info(
		'CORE1201 slot ' +
			[p.selectedSlot, held, p.getInventory().isEmpty()].join('/') +
			' END'
	)
	console.info(
		'CORE1201 cool ' +
			[
				p.cooldowns.isOnCooldown(Item.of('minecraft:stick').item),
				p.cooldowns.isOnCooldown(Item.of('minecraft:coal').item)
			].join('/') +
			' END'
	)
})
```

## What it does

Seven experience points yielded level one. Adding nine gave level two and 16 points. Assigning level four and adding two levels gave level six with zero total points on the Forge test player. Changing `xp` and `xpLevel` on the client raised the local level to three. The server still reported level zero. On the client, adding seven experience points from zero gave level one and seven total points locally.
