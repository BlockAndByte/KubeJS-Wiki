---
layout: wiki
title: "Set experience points"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a blue wool with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:blue_wool', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  player.setXp(10)
  console.info('player-set-points ' + ([player.getXp(), player.getXpLevel()].join(' / ')))
})
```

## What it does

Sets experience to ten points. The test player reached level one. This replaces the existing amount.
