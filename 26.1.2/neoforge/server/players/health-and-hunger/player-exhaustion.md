---
title: Add exhaustion
topic_id: core.server.player-exhaustion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-exhaustion.example
section: Server scripts
related:
  - core.server.player-meal
  - core.server.player-food
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a dried kelp block with your main hand. Read the result in the server log.

## Syntax

`player.addExhaustion(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `5` | Exhaustion added to the player. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:dried_kelp_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.addExhaustion(amount)` adds exhaustion. Check the next food tick for its effect on saturation.

## Example

```javascript
// Match minecraft:dried_kelp_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:dried_kelp_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.addExhaustion(5)
	console.info('player-exhaustion ' + player.foodLevel)
})
```

## What it does

Applies five exhaustion points. The test player still had 20 food immediately after the call. On the next food tick, saturation dropped from five to four and food stayed at 20.

At exactly 4 exhaustion, a food tick left saturation at 2. Adding another 0.25 and ticking again reduced saturation to 1 while hunger stayed at 12.
