---
layout: wiki
title: "Check a grounded elytra boost"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a lime wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:lime_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Store the delta movement result in before.
	const before = player.getDeltaMovement()
	player.boostElytraFlight()
	console.info(
		'player-glide ' +
			[player.isFallFlying(), before.equals(player.getDeltaMovement())].join(' / ')
	)
})
```

## What it does

The grounded player was not gliding and the velocity remained unchanged. Compare [a gliding player](player-flight.md).
