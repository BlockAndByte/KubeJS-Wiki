---
title: Change levels after adding points
topic_id: core.server.player-xp-mix
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-xp-mix.example
section: Server scripts
related:
  - core.server.player-levels
  - core.server.player-experience
  - core.server.player-xp
  - core.server.player-set-level
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a light blue wool with your main hand. Read the result in the server log.

Use a test player. Each matching click changes experience and the script leaves that change in place.

## Syntax

The example sets `player.xp` first, then assigns `player.xpLevel`. The second assignment clears the point counter.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:light_blue_wool'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:light_blue_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:light_blue_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.xp = 10
	// Store the xp level result in before.
	const before = player.xpLevel
	player.xpLevel = 3
	console.info('player-xp-mix ' + [before, player.xpLevel, player.xp].join(' / '))
})
```

## What it does

Replaces the player’s experience. Ten points produced level one. Setting level three then reset the point counter to zero.
