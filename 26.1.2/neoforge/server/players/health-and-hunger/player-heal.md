---
title: Restore a player’s health
topic_id: core.server.player-heal
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-heal.example
section: Server scripts
related:
  - core.server.player-meal
  - core.server.player-food
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a pink concrete with your main hand. Read the result in the server log.

## Syntax

`player.heal()`

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pink_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`player.heal()` restores health and also affects food and saturation. The example compares current and maximum health.

## Example

```javascript
// Match minecraft:pink_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:pink_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.heal()
	console.info('player-heal ' + (player.health === player.maxHealth))
})
```

## What it does

Restores health to the maximum. The test player started with five health points.

With a custom maximum of 30, `heal()` raised health from 6 to 30, hunger from 4 to 20 and saturation from 1 to 20. For a smaller health change, `heal(2)` raised health from 16 to 18 on a player with a maximum of 20.
