---
layout: wiki
title: "Check line of sight"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:emerald_block', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const block = event.getBlock()
  const player = event.player
  console.info('player-sight ' + ([player.getReachDistance(), player.canEntityBeSeen(event.player)].join(' / ')))
})
```

## What it does

The test player reported a reach of 4.5. The visibility check with that same player as the target returned false. This does not test visibility between two different players.
