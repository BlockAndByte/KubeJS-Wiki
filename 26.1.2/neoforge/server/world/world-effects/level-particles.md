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

## Syntax

`level.spawnParticles(type, overrideLimiter, x, y, z, dx, dy, dz, count, speed)` sets the particle and limiter flag first. The position and spread come before the particle count and speed.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:polished_diorite'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

The example reads `event.hand` from the callback parameter.

## Example

```javascript
// Match minecraft:polished_diorite, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:polished_diorite', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	// Get level from this event.
	const level = event.level
	// Choose the space above the clicked block.
	const pos = event.block.pos.above()
	// Center the X coordinate within the block.
	const x = pos.x + 0.5
	// Use the height of the space above the block.
	const y = pos.y
	// Center the Z coordinate within the block.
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
