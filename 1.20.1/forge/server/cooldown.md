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

`kubejs/server_scripts/cooldown.js`

## Syntax

`p.addItemCooldown(item, ticks)` starts a cooldown for that item type.

## Example

```javascript
// Apply an item cooldown.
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
	// Apply an item cooldown.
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

The simulated player received a 20-tick stick cooldown. The stick was on cooldown immediately afterward and coal was unaffected. A cooldown applied locally to the diamond hoe left the iron hoe ready to use.
