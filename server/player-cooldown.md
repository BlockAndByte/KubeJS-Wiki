---
layout: wiki
title: "Apply an item cooldown"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an ice with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:ice', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const stack = Item.of('minecraft:diamond_hoe')
  const before = player.getCooldowns().isOnCooldown(stack)
  player.addItemCooldown('minecraft:diamond_hoe', 40)
  console.info('player-cooldown ' + ([before, player.getCooldowns().isOnCooldown(stack)].join(' / ')))
})
```

## What it does

The hoe was ready before the call and on cooldown afterward. The server sent a cooldown packet for `minecraft:diamond_hoe` lasting 40 ticks.
