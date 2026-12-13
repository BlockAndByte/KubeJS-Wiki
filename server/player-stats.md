---
layout: wiki
title: "Read player movement statistics"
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
  console.info('player-stats ' + ([stats.getPlayTime(), stats.getJumps(), stats.getWalkDistance(), stats.getSprintDistance(), stats.getSwimDistance(), stats.getCrouchDistance()].join(' / ')))
})
```

## What it does

Reads the player’s play time, jump count and four movement counters. A new test player had zero for each.
