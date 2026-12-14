---
layout: wiki
title: "Drop a diamond hoe relative to a player"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

**Use a test world.** This creates a diamond hoe on each click. Right-click a mossy stone bricks with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:mossy_stone_bricks', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const Vec = Java.loadClass('net.minecraft.world.phys.Vec3')
  const item = player.spawnAtLocation(Item.of('minecraft:diamond_hoe'), new Vec(0, 1, 0))
  console.info('level-drop-at ' + (item.getItem().id + ' / ' + (item.getY() - player.getY())))
})
```

## What it does

The vector is relative to the player. The test found a diamond hoe item entity one block above the player’s position.
