---
layout: wiki
title: "Restore a player\u2019s health"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a pink concrete with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:pink_concrete', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  player.heal()
  console.info('player-heal ' + (player.getHealth() === player.getMaxHealth()))
})
```

## What it does

Restores health to the maximum. The test player started with five health points.
