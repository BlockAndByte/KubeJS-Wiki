---
layout: wiki
title: "Read player damage statistics"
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
  console.info('stat-damage ' + ([stats.getDamageDealt(), stats.getDamageTaken(), stats.getDamageAbsorbed(), stats.getDamageResisted(), stats.getDeaths()].join(' / ')))
})
```

## What it does

Prints damage dealt, taken, absorbed and resisted, then deaths. A new player had zero in each counter.
