---
layout: wiki
title: "Send happy villager particles"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a polished diorite with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:polished_diorite', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.getLevel()
	// Store the above result in pos.
	const pos = event.getBlock().getPos().above()
	// Store the x result in x.
	const x = pos.getX() + 0.5
	// Store the y result in y.
	const y = pos.getY()
	// Store the z result in z.
	const z = pos.getZ() + 0.5
	// Load the ParticleTypes Java class.
	const types = Java.loadClass('net.minecraft.core.particles.ParticleTypes')
	level.spawnParticles(types.HAPPY_VILLAGER, false, x, y, z, 0.2, 0.2, 0.2, 6, 0.01)
	console.info('level-particles ' + 'particles')
})
```

## What it does

Sends six happy villager particles with the limiter override disabled. The server packet had the expected particle type, count and flag.
