---
layout: wiki
title: "Read the server statistics counter"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a smooth stone with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:smooth_stone', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  console.info('player-counter-read ' + (player.getStatsCounter() != null))
})
```

## What it does

The test player returned a statistics counter. This checks that the counter is available.
