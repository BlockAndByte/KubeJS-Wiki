---
title: Temporarily switch a Survival player to Creative
topic_id: core.server.player-mode
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-mode.example
section: Server scripts
related:
  - core.server.player-spawn
  - core.server.player-ray
  - core.server.player-menu-ray
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

**Use a disposable test world.** This briefly changes your game mode. Start in Survival. Right-click a red concrete with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:red_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`player.gameMode().name()`

Check the starting game mode before changing `player.creativeMode`. Setting it to `false` selects Survival even if the player started in Adventure.

## Example

```javascript
// Match minecraft:red_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:red_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (player.gameMode().name() !== 'SURVIVAL') return
	// Set the initial creative value.
	let creative = false
	try {
		player.creativeMode = true
		creative = player.creative
	} finally {
		player.creativeMode = false
	}
	console.info('player-mode ' + (creative + ' / ' + player.gameMode().name()))
})
```

## What it does

Runs only in Survival. It switches the player to Creative, checks the result and restores Survival in `finally`. Look for `true / SURVIVAL` in the log.

The Survival guard matters. Starting in Adventure, enabling Creative and then calling `player.creativeMode = false` left the player in Survival.
