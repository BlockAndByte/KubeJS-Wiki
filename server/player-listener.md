---
layout: wiki
title: "Inspect the inventory change listener"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a gray wool with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:gray_wool', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  console.info('player-listener ' + (player.getInventoryChangeListener() != null))
})
```

## What it does

Checks whether the server player has an inventory-change listener. The test player had one.
