---
title: "Apply an item cooldown"
topic_id: core.server.cooldown
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cooldown.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/cooldown.js`

```javascript
// Apply an item cooldown.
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
	// Apply an item cooldown.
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

The simulated player received a 20-tick stick cooldown. The stick was on cooldown immediately afterward and coal was unaffected. A cooldown applied locally to the diamond hoe left the iron hoe ready to use.
