---
title: Set experience points
topic_id: core.server.player-set-points
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-set-points.example
section: Server scripts
related:
  - core.server.player-xp
  - core.server.player-set-level
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a blue wool with your main hand. Read the result in the server log.

Use a test player. Each matching click changes experience and the script leaves that change in place.

## Syntax

Assign `player.xp` to replace the player’s current experience with a point total.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:blue_wool'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:blue_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:blue_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.xp = 10
	console.info('player-set-points ' + [player.xp, player.xpLevel].join(' / '))
})
```

## What it does

Sets experience to ten points. The test player reached level one. This replaces the existing amount.
