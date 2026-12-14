---
layout: wiki
title: "Spawn a chicken at a chosen position"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Each click creates a chicken. Right-click a granite with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:granite', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const level = event.getLevel()
  const pos = event.getBlock().getPos().above()
  const x = pos.getX() + 0.5
  const y = pos.getY()
  const z = pos.getZ() + 0.5
  level.spawnEntity('minecraft:chicken', mob => {
    mob.setPos(x, y, z)
    mob.addTag('garden_chicken')
  })
  console.info('level-spawn ' + ('chicken'))
})
```

## What it does

Adds a chicken tagged `garden_chicken` at the center of the space above the block. The server found one new chicken at that position.
