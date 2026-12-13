---
layout: wiki
title: "Change levels after adding points"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a light blue wool with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:light_blue_wool', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  player.setXp(10)
  const before = player.getXpLevel()
  player.setXpLevel(3)
  console.info('player-xp-mix ' + ([before, player.getXpLevel(), player.getXp()].join(' / ')))
})
```

## What it does

Replaces the player’s experience. Ten points produced level one. Setting level three then reset the point counter to zero.
