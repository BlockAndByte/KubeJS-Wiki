---
title: Read a player’s experience
topic_id: core.server.player-xp
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-xp.example
section: Server scripts
related:
  - core.server.player-experience
  - core.server.player-xp-mix
  - core.server.player-set-level
  - core.server.player-set-points
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

Read `player.xp` for points and `player.xpLevel` for levels.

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
	console.info('player-xp ' + [player.xp, player.xpLevel].join(' / '))
})
```

## What it does

Reads experience and level separately. Both were zero on the fresh test player.
