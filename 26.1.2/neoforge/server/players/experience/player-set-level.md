---
title: Set an experience level
topic_id: core.server.player-set-level
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-set-level.example
section: Server scripts
related:
  - core.server.player-xp-mix
  - core.server.player-xp
  - core.server.player-set-points
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a cyan wool with your main hand. Read the result in the server log.

Use a test player. Each matching click changes experience and the script leaves that change in place.

## Syntax

Assign `player.xpLevel` to set an absolute level. This clears stored points and partial progress.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cyan_wool'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:cyan_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:cyan_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.xpLevel = 4
	console.info('player-set-level ' + [player.xpLevel, player.xp].join(' / '))
})
```

## What it does

Sets the player to level four. The point counter returned zero after the change.

Setting level 3 cleared the accumulated points and partial progress. Setting a negative level returned the player to level 0.
