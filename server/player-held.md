---
layout: wiki
title: "Check both hands for an item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Start with an empty inventory. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  if (!player.getInventory().isEmpty()) return
  player.setItemInHand('main_hand', Item.of('minecraft:diamond_hoe'))
  const result = [player.isHoldingInAnyHand('minecraft:diamond_hoe'), player.isHoldingInAnyHand('minecraft:stick')].join(' / ')
  player.setItemInHand('main_hand', Item.getEmpty())
  player.setItemInHand('off_hand', Item.getEmpty())
  console.info('player-held ' + (result))
})
```

## What it does

With an empty inventory, puts a diamond hoe in the main hand, checks both hands for a hoe and a stick, then removes the temporary hoe. The checks returned true and false.
