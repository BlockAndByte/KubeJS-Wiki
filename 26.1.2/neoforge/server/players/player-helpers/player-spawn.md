---
title: Set a respawn location
topic_id: core.server.player-spawn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-spawn.example
section: Server scripts
related:
  - core.server.player-mode
  - core.server.player-ray
  - core.server.player-spawn-check
  - core.server.player-menu-ray
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

**Use a disposable test world.** This replaces your respawn point. Leave two clear blocks above the target. Right-click a green concrete with your main hand. Read the result in the server log.

## Syntax

Assign the block above the clicked block to `player.spawnLocation`. This replaces the personal respawn location.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:green_concrete'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:green_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:green_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Select the block above the event block.
	const target = event.block.up
	player.spawnLocation = target
	console.info('player-spawn ' + player.spawnLocation.pos.equals(target.pos))
})
```

## What it does

Sets the player’s respawn point above the clicked block. The stored position matched that target. This check did not trigger a respawn.

`player.spawnLocation` returned `null` before a personal spawn was set.

## Issues

> A player in the Overworld set a Nether spawn point. Minecraft saved the correct dimension, but `player.spawnLocation` returned a block at the same coordinates in the Overworld. The returned block alone cannot confirm the saved dimension.
