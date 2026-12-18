---
title: Send happy villager particles
topic_id: core.server.level-particles
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-particles.example
section: Server scripts
related:
  - core.server.level-force-particles
  - core.server.level-flash-player
  - core.server.level-rocket
  - core.server.level-flash
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a polished diorite with your main hand. Read the result in the server log.

```javascript
// Match minecraft:polished_diorite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:polished_diorite', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.level
	// Store the above result in pos.
	const pos = event.block.pos.above()
	// Store the x result in x.
	const x = pos.x + 0.5
	// Store the y result in y.
	const y = pos.y
	// Store the z result in z.
	const z = pos.z + 0.5
	// Load the ParticleTypes Java class.
	const types = Java.loadClass('net.minecraft.core.particles.ParticleTypes')
	// Particle, override distance limit, x, y, z, X spread, Y spread, Z spread, count, speed.
	level.spawnParticles(types.HAPPY_VILLAGER, false, x, y, z, 0.2, 0.2, 0.2, 6, 0.01)
	console.info('level-particles ' + 'particles')
})
```

## What it does

Sends six happy villager particles with the limiter override disabled. The server packet had the expected particle type, count and flag.
