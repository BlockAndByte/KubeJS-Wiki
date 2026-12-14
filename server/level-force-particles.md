---
layout: wiki
title: "Send particles with the limiter override"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a polished granite with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:polished_granite', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const level = event.getLevel()
  const pos = event.getBlock().getPos().above()
  const x = pos.getX() + 0.5
  const y = pos.getY()
  const z = pos.getZ() + 0.5
  const types = Java.loadClass('net.minecraft.core.particles.ParticleTypes')
  level.spawnParticles(types.HEART, true, x, y, z, 0, 0, 0, 3, 0)
  console.info('level-force-particles ' + ('hearts'))
})
```

## What it does

Sends three heart particles with the limiter override enabled. The server packet had the expected type, count and flag.
