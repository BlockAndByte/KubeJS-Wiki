---
layout: wiki
title: "Read item use statistics"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  const stats = player.getStats()
  console.info('stat-items ' + ([stats.getItemsCrafted('minecraft:diamond_hoe'), stats.getItemsUsed('minecraft:diamond_hoe'), stats.getItemsBroken('minecraft:diamond_hoe'), stats.getItemsPickedUp('minecraft:diamond_hoe'), stats.getItemsDropped('minecraft:diamond_hoe')].join(' / ')))
})
```

## What it does

Reads how many diamond hoes the player crafted, used, broke, picked up and dropped. These are historical counts, independent of the current inventory.
