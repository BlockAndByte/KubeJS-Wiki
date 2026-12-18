---
title: Check operator status
topic_id: core.server.player-operator
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-operator.example
section: Server scripts
related:
  - core.server.player-permission
  - core.server.permission-thresholds
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a white concrete with your main hand. Read the result in the server log.

```javascript
// Match minecraft:white_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:white_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info('player-operator ' + player.op)
})
```

## What it does

Checks whether the player is an operator. The non-operator test player returned `false`.
