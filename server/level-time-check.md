---
layout: wiki
title: "Check which clock setTime changes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**Use a disposable test world.** This temporarily changes the world game counter. Right-click a mossy cobblestone with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:mossy_cobblestone', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.getLevel()
	// Store the level data result in data.
	const data = level.getLevelData()
	// Store the game time result in before.
	const before = data.getGameTime()
	// Store the overworld clock time result in daylight.
	const daylight = level.getOverworldClockTime()
	// Declare result for use below.
	let result
	try {
		level.setTime(before + 10)
		result = data.getGameTime() - before + ' / ' + (daylight === level.getOverworldClockTime())
	} finally {
		level.setTime(before)
	}
	console.info('level-time-check ' + (result + ' / ' + (data.getGameTime() === before)))
})
```

## What it does

`setTime` advanced the level game counter by 10 and left the Overworld clock unchanged. The `finally` block restored the counter. The log reads `10 / true / true`.
