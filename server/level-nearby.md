---
layout: wiki
title: "Find entities inside a box"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a chiseled stone bricks with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:chiseled_stone_bricks', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const level = event.getLevel()
  const pos = event.getBlock().getPos().above()
  const x = pos.getX() + 0.5
  const y = pos.getY()
  const z = pos.getZ() + 0.5
  const box = Java.loadClass('net.minecraft.world.phys.AABB')
  const area = new box(x - 2, y - 2, z - 2, x + 2, y + 2, z + 2)
  console.info('level-nearby ' + (level.getEntitiesWithin(area).filter(e => e.entityTags().contains('garden_chicken')).length))
})
```

## What it does

Counts entities tagged `garden_chicken` in a box centered above the block. With one tagged chicken in the area, the result was 1.
