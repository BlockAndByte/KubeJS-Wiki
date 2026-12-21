---
title: Boost gliding movement
topic_id: core.server.player-flight
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-flight.example
section: Server scripts
related:
  - core.server.player-wear-held
  - core.server.player-wear-equip
  - core.server.player-glide
  - core.server.player-sight
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a magenta wool with your main hand. Read the result in the server log.

## Syntax

Check `player.fallFlying` before calling `player.boostElytraFlight()`. Compare the velocity vectors before and after the call.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:magenta_wool'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.boostElytraFlight()`

## Example

```javascript
// Match minecraft:magenta_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:magenta_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.fallFlying) return
	// Store the delta movement result in before.
	const before = player.deltaMovement
	player.boostElytraFlight()
	console.info('player-flight ' + before.equals(player.deltaMovement))
})
```

## What it does

Runs only while gliding. A test player with fall flying enabled had a different velocity after the call. The `false` result means the two vectors were different.
