---
title: Read the current menu
topic_id: core.server.player-menu
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-menu.example
section: Server scripts
related:
  - core.server.player-menu-rows
  - core.server.player-menu-inventory
  - core.server.player-menu-click-position
  - core.server.player-menu-refresh
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a gray concrete with your main hand. Read the result in the server log.

## Syntax

Read `player.openInventory.containerId` for the current menu ID.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:gray_concrete'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Match minecraft:gray_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:gray_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the open inventory result in menu.
	const menu = player.openInventory
	console.info('player-menu ' + menu.containerId)
})
```

## What it does

Prints the player’s current menu ID. The test player had the personal inventory menu open and reported zero.
