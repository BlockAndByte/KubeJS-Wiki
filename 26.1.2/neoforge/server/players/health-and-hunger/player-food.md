---
title: Read a player’s food level
topic_id: core.server.player-food
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-food.example
section: Server scripts
related:
  - core.server.player-exhaustion
  - core.server.player-meal
  - core.server.player-heal
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

Read `player.foodLevel` and `player.saturation` separately. The log prints the food level first.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	console.info('player-food ' + [player.foodLevel, player.saturation].join(' / '))
})
```

## What it does

Prints food level and saturation. The fresh test player reported 20 and 5.
