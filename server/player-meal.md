---
layout: wiki
title: "Add food and saturation"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a hay block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:hay_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the food level result in food.
	const food = player.getFoodLevel()
	// Store the saturation result in saturation.
	const saturation = player.getSaturation()
	player.setFoodLevel(10)
	player.setSaturation(1)
	player.addFood(3, 0.5)
	// Set the initial result value.
	const result = [player.getFoodLevel(), player.getSaturation()].join(' / ')
	player.setFoodLevel(food)
	player.setSaturation(saturation)
	console.info('player-meal ' + result)
})
```

## What it does

Saves hunger and saturation, sets them to 10 and 1, then adds three food points with a saturation modifier of 0.5. The result was 13 food and 4 saturation. The script restores both starting values.

`addFood` limited hunger to the range 0 through 20 and saturation to the resulting hunger level. The direct setters accepted values outside that range, including negative values.
