---
title: Check line of sight
topic_id: core.server.player-sight
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-sight.example
section: Server scripts
related:
  - core.server.player-flight
  - core.server.player-glide
  - core.server.player-type
  - core.server.player-self
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

The example uses the same player as observer and target in `player.canEntityBeSeen(target)`.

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
	console.info(
		'player-sight ' +
			[player.reachDistance, player.canEntityBeSeen(event.player)].join(' / ')
	)
})
```

## What it does

The test player reported a reach of 4.5. The visibility check with that same player as the target returned false. This does not test visibility between two different players.
