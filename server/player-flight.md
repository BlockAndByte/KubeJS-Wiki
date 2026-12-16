---
layout: wiki
title: "Boost gliding movement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a magenta wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:magenta_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	if (!player.isFallFlying()) return
	// Store the delta movement result in before.
	const before = player.getDeltaMovement()
	player.boostElytraFlight()
	console.info('player-flight ' + before.equals(player.getDeltaMovement()))
})
```

## What it does

Runs only while gliding. A test player with fall flying enabled had a different velocity after the call. The `false` result means the two vectors were different.
