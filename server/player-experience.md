---
layout: wiki
title: "Add experience points"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a lapis block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:lapis_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const before = player.getXp()
  player.addXP(5)
  console.info('player-experience ' + ([before, player.getXp(), player.getXpLevel()].join(' / ')))
})
```

## What it does

Awards five experience points. A player starting at zero had five points and was still at level zero.
