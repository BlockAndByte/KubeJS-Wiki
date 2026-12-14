---
layout: wiki
title: "Create a visual lightning bolt"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an andesite with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:andesite', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const level = event.getLevel()
  const pos = event.getBlock().getPos().above()
  const x = pos.getX() + 0.5
  const y = pos.getY()
  const z = pos.getZ() + 0.5
  level.spawnLightning(x, y, z, true)
  console.info('level-flash ' + ('lightning'))
})
```

## What it does

Creates one lightning bolt in visual-only mode with no player assigned as its cause. The check inspected the entity before its first tick.
