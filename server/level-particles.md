---
layout: wiki
title: "Send happy villager particles"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a polished diorite with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:polished_diorite', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const level = event.getLevel()
  const pos = event.getBlock().getPos().above()
  const x = pos.getX() + 0.5
  const y = pos.getY()
  const z = pos.getZ() + 0.5
  const types = Java.loadClass('net.minecraft.core.particles.ParticleTypes')
  level.spawnParticles(types.HAPPY_VILLAGER, false, x, y, z, 0.2, 0.2, 0.2, 6, 0.01)
  console.info('level-particles ' + ('particles'))
})
```

## What it does

Sends six happy villager particles with the limiter override disabled. The server packet had the expected particle type, count and flag.
