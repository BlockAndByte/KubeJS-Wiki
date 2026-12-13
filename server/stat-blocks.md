---
layout: wiki
title: "Read block and entity statistics"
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
  console.info('stat-blocks ' + ([stats.getBlocksMined('minecraft:stone'), stats.getKilled('minecraft:chicken'), stats.getKilledBy('minecraft:zombie')].join(' / ')))
})
```

## What it does

Reads the counts of stone mined, chickens killed and deaths attributed to zombies. The fresh test player had zero for each.
