---
layout: wiki
title: "Read a player\u2019s food level"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  console.info('player-food ' + ([player.getFoodLevel(), player.getSaturation()].join(' / ')))
})
```

## What it does

Prints food level and saturation. The fresh test player reported 20 and 5.
