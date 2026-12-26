---
title: Check a grounded elytra boost
topic_id: core.server.player-glide
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-glide.example
section: Server scripts
related:
  - core.server.player-wear-equip
  - core.server.player-flight
  - core.server.player-sight
  - core.server.player-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a lime wool with your main hand. Read the result in the server log.

## Syntax

`player.boostElytraFlight()`

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:lime_wool'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Call `player.boostElytraFlight()` while standing on the ground. The first log value reports gliding and the second checks whether velocity stayed the same.

## Example

```javascript
// Match minecraft:lime_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:lime_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the delta movement result in before.
	const before = player.deltaMovement
	player.boostElytraFlight()
	console.info(
		'player-glide ' +
			[player.fallFlying, before.equals(player.deltaMovement)].join(' / ')
	)
})
```

## What it does

The grounded player was not gliding and the velocity remained unchanged. Compare [a gliding player](player-flight.md).
