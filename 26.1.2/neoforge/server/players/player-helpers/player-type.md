---
title: Check player type
topic_id: core.server.player-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-type.example
section: Server scripts
related:
  - core.server.player-glide
  - core.server.player-sight
  - core.server.player-self
  - core.server.player-spawn-check
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	console.info(
		'player-type ' +
			[
				player.player,
				player.living,
				player.fake,
				player.serverPlayer,
				player.clientPlayer,
				player.miningBlock
			].join(' / ')
	)
})
```

## What it does

Checks the player, living, fake, server-side, client-side and mining flags in order. The isolated server used a fake player, so the third flag was true.

`isMiningBlock()` returned `false` while idle, `true` after mining started and `false` after the player aborted. The target block remained in place.
