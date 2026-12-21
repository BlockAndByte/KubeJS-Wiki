---
title: "Restore hunger"
topic_id: core.server.add-food
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-food.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/add-food.js`

## Syntax

`p.addFood(points, saturationModifier)` adds food using the second argument as a modifier. Compare food and saturation separately.

## Example

```javascript
// Restore hunger.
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
	// Restore hunger.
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

Starting with 12 food points and two saturation points, `player.addFood(3, 0.5)` raised food to 15 and saturation to five on the Forge test player. Change food on the server. Client-only edits raised local food to 16 and saturation to six while the server still reported 20 and five. Calling `addExhaustion(1)` increased exhaustion by one on the survival server. The same call on the client left exhaustion unchanged.
