---
title: Send particles with the limiter override
topic_id: core.server.level-force-particles
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-force-particles.example
section: Server scripts
related:
  - core.server.level-particles
  - core.server.level-flash-player
  - core.server.level-rocket
  - core.server.level-flash
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a polished granite with your main hand. Read the result in the server log.

```javascript
// Match minecraft:polished_granite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:polished_granite', event => {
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
	level.spawnParticles(types.HEART, true, x, y, z, 0, 0, 0, 3, 0)
	console.info('level-force-particles ' + 'hearts')
})
```

## What it does

Sends three heart particles with the limiter override enabled. The server packet had the expected type, count and flag.
