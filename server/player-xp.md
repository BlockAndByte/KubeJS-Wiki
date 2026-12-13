---
layout: wiki
title: "Read a player\u2019s experience"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  console.info('player-xp ' + ([player.getXp(), player.getXpLevel()].join(' / ')))
})
```

## What it does

Reads experience and level separately. Both were zero on the fresh test player.
