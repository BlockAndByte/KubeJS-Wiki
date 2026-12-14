---
layout: wiki
title: "Set the player associated with a visual bolt"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a polished andesite with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:polished_andesite', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const level = event.getLevel()
  const pos = event.getBlock().getPos().above()
  const x = pos.getX() + 0.5
  const y = pos.getY()
  const z = pos.getZ() + 0.5
  level.spawnLightning(x, y, z, true, player)
  console.info('level-flash-player ' + ('player bolt'))
})
```

## What it does

Creates one visual-only bolt. The bolt’s cause is the player who clicked the block.
