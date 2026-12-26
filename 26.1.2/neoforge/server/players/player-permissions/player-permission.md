---
title: Check permission levels
topic_id: core.server.player-permission
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-permission.example
section: Server scripts
related:
  - core.server.player-operator
  - core.server.permission-thresholds
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a lime concrete with your main hand. Read the result in the server log.

## Syntax

`player.hasPermission(level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `0` | Minimum permission level required for this check to pass. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:lime_concrete'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.hasPermission(level)` tests a threshold. The example prints the checks for levels 0 and 2 in that order.

## Example

```javascript
// Match minecraft:lime_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:lime_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info('player-permission ' + (player.hasPermission(0) + ' / ' + player.hasPermission(2)))
})
```

## What it does

Checks permission levels 0 and 2. The test player passed level 0 and failed level 2.
