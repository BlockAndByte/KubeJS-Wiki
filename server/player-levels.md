---
layout: wiki
title: "Add experience levels"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a bookshelf with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:bookshelf', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  const before = player.getXpLevel()
  player.addXPLevels(2)
  console.info('player-levels ' + ([before, player.getXpLevel(), player.getXp()].join(' / ')))
})
```

## What it does

Adds two levels. On the fresh test player the level rose from zero to two while `getXp()` still returned zero.
