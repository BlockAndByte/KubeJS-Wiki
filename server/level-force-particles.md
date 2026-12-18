---
layout: wiki
title: "Send particles with the limiter override"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a polished granite with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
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
	level.spawnParticles(types.HEART, true, x, y, z, 0, 0, 0, 3, 0)
	console.info('level-force-particles ' + 'hearts')
})
```

## What it does

Sends three heart particles with the limiter override enabled. The server packet had the expected type, count and flag.
