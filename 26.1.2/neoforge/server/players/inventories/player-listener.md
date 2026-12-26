---
title: Inspect the inventory change listener
topic_id: core.server.player-listener
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-listener.example
section: Server scripts
related:
  - core.server.inventory-check
  - core.server.player-update
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a gray wool with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:gray_wool'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`player.inventoryChangeListener` exposes the existing listener. The null check here does not register a callback.

## Example

```javascript
// Match minecraft:gray_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:gray_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info('player-listener ' + (player.inventoryChangeListener != null))
})
```

## What it does

Checks whether the server player has an inventory-change listener. The test player had one.
