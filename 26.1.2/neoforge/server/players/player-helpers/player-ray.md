---
title: Trace a player’s view
topic_id: core.server.player-ray
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-ray.example
section: Server scripts
related:
  - core.server.player-spawn
  - core.server.player-mode
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`player.rayTrace()`

`player.rayTrace(rayTrace)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `rayTrace` | `5` | Maximum distance in blocks to check along the line of sight. |

`player.rayTrace(distance, includeFluids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `distance` | `5` | Maximum distance to trace in blocks. |
| `includeFluids` | `false` | Controls whether the trace can stop on a fluid. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.rayTrace(distance, includeFluids)` traces the view up to the distance in blocks. Pass `false` to trace through source water.

`player.rayTrace()` Reach, include fluids.

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	console.info(
		'player-ray ' +
			// Reach, include fluids.
			[player.rayTrace().type, player.rayTrace(5).type, player.rayTrace(5, false).type].join(
				' / '
			)
	)
})
```

## What it does

Checks the default view trace, one limited to five blocks and one with its boolean argument disabled. The synthetic click did not aim the test player at the block, so all three traces returned `MISS`.

With source water in front of stone, `rayTrace(5)` and `rayTrace(5, true)` hit the water. `rayTrace(5, false)` reached the stone. A ray too short to reach its target returned `MISS`.
