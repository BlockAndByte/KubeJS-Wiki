---
title: Add food and saturation
topic_id: core.server.player-meal
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-meal.example
section: Server scripts
related:
  - core.server.player-exhaustion
  - core.server.player-food
  - core.server.player-heal
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a hay block with your main hand. Read the result in the server log.

## Syntax

`player.addFood(points, saturationModifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `points` | `3` | Hunger points to add. |
| `saturationModifier` | `0.5` | Multiplier used to calculate the saturation restored. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:hay_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.addFood(points, saturationModifier)` adds food using a multiplier for saturation. The example uses a modifier of 0.5.

`player.addFood(3, 0.5)` Nutrition, saturation.

## Example

```javascript
// Match minecraft:hay_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:hay_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the food level result in food.
	const food = player.foodLevel
	// Read the player’s food saturation.
	const saturation = player.saturation
	player.foodLevel = 10
	player.saturation = 1
	// Nutrition, saturation.
	player.addFood(3, 0.5)
	// Set the initial result value.
	const result = [player.foodLevel, player.saturation].join(' / ')
	player.foodLevel = food
	player.saturation = saturation
	console.info('player-meal ' + result)
})
```

## What it does

Saves hunger and saturation, sets them to 10 and 1, then adds three food points with a saturation modifier of 0.5. The result was 13 food and 4 saturation. The script restores both starting values.

`addFood` limited hunger to the range 0 through 20 and saturation to the resulting hunger level. The direct setters accepted values outside that range, including negative values.
