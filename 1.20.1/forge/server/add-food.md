---
title: "Restore three hunger points"
topic_id: core.server.add-food
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-food.example1
---

Save this in `kubejs/server_scripts/add-food.js` and join the world after the server loads the script.

## Syntax

`player.addFood(points, saturationModifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `points` | `3` | Hunger points to add. |
| `saturationModifier` | `0.5` | Multiplier used to calculate the saturation restored. |

`player.addFood(points, saturationModifier)` adds hunger points up to the maximum. This example runs each time the player joins.

## Example

```javascript
// Restore three hunger points.
PlayerEvents.loggedIn(event => {
	// Use the player who joined.
	const player = event.player
	// Start from the current hunger value.
	const before = player.foodLevel
	// Restore three hunger points with a saturation modifier of 0.5.
	player.addFood(3, 0.5)
	console.info('Hunger restored: ' + (player.foodLevel - before))
})
```

## What it does

A player with 12 hunger points finished with 15.
