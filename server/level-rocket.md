---
layout: wiki
title: "Launch a firework above a block"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a diorite with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:diorite', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const level = event.getLevel()
  const pos = event.getBlock().getPos().above()
  const x = pos.getX() + 0.5
  const y = pos.getY()
  const z = pos.getZ() + 0.5
  const data = Item.fireworks({ flight_duration: 1, explosions: [] })
  level.spawnFireworks(x, y, z, data, 20)
  console.info('level-rocket ' + ('rocket'))
})
```

## What it does

Creates a firework rocket above the block. Its stored lifetime is 20 ticks. The firework data has flight duration 1 and no explosions.
