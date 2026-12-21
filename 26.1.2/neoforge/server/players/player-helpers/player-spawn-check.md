---
title: Check the player spawn helper
topic_id: core.server.player-spawn-check
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-spawn-check.example
section: Server scripts
related:
  - core.server.player-type
  - core.server.player-self
  - core.server.lookup-normalized-name
  - core.server.player-spawn
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a purple wool with your main hand. Read the result in the server log.

## Syntax

Compare `player.id` before and after `player.spawn()` on a player already in the world.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:purple_wool'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.spawn()`

## Example

```javascript
// Match minecraft:purple_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:purple_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Read the player entity ID.
	const before = player.id
	player.spawn()
	console.info('player-spawn-check ' + (before === player.id))
})
```

## What it does

The existing player kept the same entity ID after `spawn()`. In this build the player implementation returns immediately. This call does not create a second player or trigger a respawn.
