---
title: Check an advancement
topic_id: core.server.player-advancement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-advancement.example
section: Server scripts
related:
  - core.server.server-advancement-display
  - core.server.server-advancement-children
  - core.server.server-advancement-icon
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a black concrete with your main hand. Read the result in the server log.

```javascript
// Match minecraft:black_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:black_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	console.info('player-advancement ' + player.isAdvancementDone('minecraft:story/mine_stone'))
})
```

## What it does

Checks the Stone Age advancement. A fresh player returned `false`.
