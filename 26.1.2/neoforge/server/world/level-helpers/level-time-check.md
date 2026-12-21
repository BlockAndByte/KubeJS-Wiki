---
title: Check which clock setTime changes
topic_id: core.server.level-time-check
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-time-check.example
section: Server scripts
related:
  - core.server.level-players
  - core.server.read-level-game-rules
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

**Use a disposable test world.** This temporarily changes the world game counter. Right-click a mossy cobblestone with your main hand. Read the result in the server log.

## Syntax

Assign `level.time` to change the game counter. The example saves the old value and restores it in `finally`.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:mossy_cobblestone'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:mossy_cobblestone, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:mossy_cobblestone', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.level
	// Store the level data result in data.
	const data = level.levelData
	// Store the game time result in before.
	const before = data.gameTime
	// Store the overworld clock time result in daylight.
	const daylight = level.overworldClockTime
	// Declare result for use below.
	let result
	try {
		level.time = before + 10
		result = data.gameTime - before + ' / ' + (daylight === level.overworldClockTime)
	} finally {
		level.time = before
	}
	console.info('level-time-check ' + (result + ' / ' + (data.gameTime === before)))
})
```

## What it does

`setTime` advanced the level game counter by 10 and left the Overworld clock unchanged. The `finally` block restored the counter. The log reads `10 / true / true`.
