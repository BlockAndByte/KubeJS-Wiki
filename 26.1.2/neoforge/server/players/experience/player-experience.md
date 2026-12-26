---
title: Add experience points
topic_id: core.server.player-experience
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-experience.example
section: Server scripts
related:
  - core.server.player-levels
  - core.server.player-xp-mix
  - core.server.player-xp
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a lapis block with your main hand. Read the result in the server log.

Use a test player. Each matching click changes experience and the script leaves that change in place.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:lapis_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.addXP(addXP)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `addXP` | `5` | Number of experience points to grant. |

## Example

```javascript
// Match minecraft:lapis_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:lapis_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Record the current experience value.
	const before = player.xp
	player.addXP(5)
	console.info('player-experience ' + [before, player.xp, player.xpLevel].join(' / '))
})
```

## What it does

Awards five experience points. A player starting at zero had five points and was still at level zero.

From six points, `addXP(1)` reached level 1. `addXP(-1)` moved the player back to level 0 with six points.
